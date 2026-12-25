import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

const emptyForm = {
  name: "", email: "", phone: "", title: "",
  type: "House", city: "Lahore", area: "", beds: "3", baths: "2", price: "",
  purpose: "Sale", desc: "", image: "", agree: false,
};

// One form used for both "Post Property" (/post) and "Edit Property" (/edit/:id)
export default function PostProperty() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { properties, loading, addProperty, editProperty } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [result, setResult] = useState({ text: "", type: "" });
  const [saving, setSaving] = useState(false);

  const existing = isEdit ? properties.find((p) => p.id === id) : null;

  // edit mode: fill the form with the saved values
  useEffect(() => {
    if (existing) {
      setForm({
        ...emptyForm,
        name: existing.agent,
        phone: existing.phone,
        title: existing.title,
        type: existing.type,
        city: existing.city,
        area: existing.area || "",
        beds: String(existing.beds),
        baths: String(existing.baths),
        price: String(existing.price),
        purpose: existing.purpose,
        desc: existing.desc,
        image: existing.image || "",
        agree: true,
      });
    }
  }, [existing]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  // shrink the chosen photo and turn it into text so MongoDB can store it
  function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, 900 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      const image = canvas.toDataURL("image/jpeg", 0.7);
      setForm((prev) => ({ ...prev, image }));
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      alert("This file could not be read. Please choose a JPG or PNG photo.");
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const { name, email, phone, title, price, desc, agree } = form;
    let error = "";

    if (name.length < 3) error = "Name must be at least 3 characters.";
    else if (!isEdit && (!email.includes("@") || !email.includes("."))) error = "Enter a valid email address.";
    else if (isNaN(phone.replace(/-/g, "")) || phone.replace(/-/g, "").length < 10) error = "Phone must be numbers only (at least 10 digits).";
    else if (title.length < 5) error = "Property title must be at least 5 characters.";
    else if (price === "" || Number(price) <= 0) error = "Enter a valid price.";
    else if (desc.length < 20) error = "Description must be at least 20 characters.";
    else if (!agree) error = "Please tick the checkbox to agree.";

    if (error) {
      setResult({ text: error, type: "error" });
      return;
    }

    const data = {
      title,
      type: form.type,
      purpose: form.purpose,
      city: form.city,
      area: form.area.trim() || form.city,
      price: Number(price),
      beds: Number(form.beds),
      baths: Number(form.baths),
      agent: name,
      phone,
      desc,
    };
    if (form.image.trim()) data.image = form.image.trim();

    setSaving(true);
    try {
      if (isEdit) {
        await editProperty(id, data);
        setResult({ text: "Property updated successfully!", type: "success" });
        setTimeout(() => navigate(`/properties/${id}`), 900);
      } else {
        // default picture depends on the type
        if (!data.image) data.image = form.type === "House" ? "/images/p1.jpg" : "/images/p2.jpg";
        await addProperty(data);
        setResult({ text: `Property "${title}" saved to the database! Opening listings...`, type: "success" });
        setForm(emptyForm);
        setTimeout(() => navigate("/properties"), 1200);
      }
    } catch (err) {
      setResult({ text: "Could not save: " + err.message, type: "error" });
    } finally {
      setSaving(false);
    }
  }

  if (isEdit && !loading && !existing) {
    return (
      <section className="section">
        <div className="container"><p>Property not found.</p></div>
      </section>
    );
  }

  return (
    <>
      <div className="post-banner">
        <div className="container">
          <h1>{isEdit ? "Edit your property" : "Sell or rent out your property"}</h1>
          <p>{isEdit ? "Change the details below and save." : "Fill in the form below. It is free and takes only a few minutes."}</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="post-grid">
            <form className="box post-form" onSubmit={handleSubmit}>
              <div className="row">
                <div>
                  <label htmlFor="pname">Your name</label>
                  <input type="text" id="pname" name="name" value={form.name} onChange={handleChange} placeholder="Full name" />
                </div>
                {!isEdit && (
                  <div>
                    <label htmlFor="pemail">Email</label>
                    <input type="email" id="pemail" name="email" value={form.email} onChange={handleChange} placeholder="name@example.com" />
                  </div>
                )}
              </div>

              <label htmlFor="pphone">Phone number</label>
              <input type="text" id="pphone" name="phone" value={form.phone} onChange={handleChange} placeholder="03001234567" />

              <label htmlFor="ptitle">Property title</label>
              <input type="text" id="ptitle" name="title" value={form.title} onChange={handleChange} placeholder="e.g. 5 Marla House in DHA" />

              <div className="row">
                <div>
                  <label htmlFor="ptype">Type</label>
                  <select id="ptype" name="type" value={form.type} onChange={handleChange}>
                    <option>House</option>
                    <option>Flat</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="pcity">City</label>
                  <select id="pcity" name="city" value={form.city} onChange={handleChange}>
                    <option>Lahore</option>
                    <option>Islamabad</option>
                    <option>Karachi</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="pprice">Price (PKR)</label>
                  <input type="number" id="pprice" name="price" value={form.price} onChange={handleChange} placeholder="e.g. 15000000" />
                </div>
              </div>

              <div className="row">
                <div>
                  <label htmlFor="parea">Area</label>
                  <input type="text" id="parea" name="area" value={form.area} onChange={handleChange} placeholder="e.g. DHA Phase 5" />
                </div>
                <div>
                  <label htmlFor="pbeds">Bedrooms</label>
                  <input type="number" id="pbeds" name="beds" min="0" value={form.beds} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="pbaths">Bathrooms</label>
                  <input type="number" id="pbaths" name="baths" min="0" value={form.baths} onChange={handleChange} />
                </div>
              </div>

              <label htmlFor="pfile">Photo (optional)</label>
              <input type="file" id="pfile" accept="image/*" onChange={handleFile} />
              <label htmlFor="pimage">Or paste an image link</label>
              <input type="text" id="pimage" name="image" value={form.image.startsWith("data:") ? "" : form.image} onChange={handleChange} placeholder="Paste an image address" />
              {form.image.trim() && (
                <img key={form.image} className="preview" src={form.image.trim()} alt="Preview (check the address if no picture shows)" />
              )}

              <label>Purpose</label>
              <input type="radio" name="purpose" id="sale" value="Sale" checked={form.purpose === "Sale"} onChange={handleChange} /> For Sale
              &nbsp;&nbsp;
              <input type="radio" name="purpose" id="rent" value="Rent" checked={form.purpose === "Rent"} onChange={handleChange} /> For Rent

              <label htmlFor="pdesc">Description</label>
              <textarea id="pdesc" name="desc" rows="4" value={form.desc} onChange={handleChange} placeholder="Write a few lines about the property (at least 20 characters)" />

              <br />
              <input type="checkbox" id="pagree" name="agree" checked={form.agree} onChange={handleChange} /> I confirm that the information is correct
              <br /><br />
              <button type="submit" disabled={saving}>
                {saving ? "Saving..." : isEdit ? "Save Changes" : "Post Property"}
              </button>
              <p className={"message " + result.type}>{result.text}</p>
            </form>

            <div className="tips">
              <h3>Tips for a good listing</h3>
              <ul>
                <li>Write a clear title with the size and area.</li>
                <li>Enter the correct price in PKR.</li>
                <li>Describe rooms, parking and nearby places.</li>
                <li>Give a phone number that is always on.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
