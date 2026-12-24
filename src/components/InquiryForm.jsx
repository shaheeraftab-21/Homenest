import { useState } from "react";
import { sendInquiry } from "../api.js";

// Used on the Home page and the Details page. Inquiries are saved in MongoDB.
export default function InquiryForm({ title, msgPlaceholder, propertyId }) {
  const [form, setForm] = useState({ name: "", phone: "", msg: "" });
  const [result, setResult] = useState({ text: "", type: "" });
  const [sending, setSending] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const { name, phone, msg } = form;

    if (name === "" || phone === "" || msg === "") {
      setResult({ text: "Please fill all the fields.", type: "error" });
      return;
    }
    if (isNaN(phone) || phone.length < 10) {
      setResult({ text: "Phone must be numbers only (at least 10 digits).", type: "error" });
      return;
    }

    setSending(true);
    try {
      await sendInquiry({ name, phone, message: msg, propertyId });
      setResult({ text: `Thank you ${name}! We will contact you soon.`, type: "success" });
      setForm({ name: "", phone: "", msg: "" });
    } catch (err) {
      setResult({ text: "Could not send inquiry: " + err.message, type: "error" });
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="box" onSubmit={handleSubmit}>
      {title && <h3>{title}</h3>}
      <label htmlFor="iname">Your name</label>
      <input type="text" id="iname" name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" />
      <label htmlFor="iphone">Phone number</label>
      <input type="text" id="iphone" name="phone" value={form.phone} onChange={handleChange} placeholder="03001234567" />
      <label htmlFor="imsg">Message</label>
      <textarea id="imsg" name="msg" rows="3" value={form.msg} onChange={handleChange} placeholder={msgPlaceholder} />
      <br /><br />
      <button type="submit" disabled={sending}>{sending ? "Sending..." : title ? "Send" : "Send Inquiry"}</button>
      <p className={"message " + result.type}>{result.text}</p>
    </form>
  );
}
