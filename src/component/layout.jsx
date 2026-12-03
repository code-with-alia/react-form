import { useState } from "react";

const SUBJECTS = ["physics", "maths", "computer"];

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  contact: "",
  gender: "",
  subjects: [],
  resume: null,
  message: "",
};

const inputClass =
  "w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200";

const Layout = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };


  const handleSubjectChange = (e) => {
    const { value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      subjects: checked ? [...prev.subjects, value] : prev.subjects.filter((s) => s !== value),
    }));
  };

  const handleFileChange = (e) => {
    setForm((prev) => ({ ...prev, resume: e.target.files[0] || null }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!/^\d{10,15}$/.test(form.contact))
      newErrors.contact = "Enter a valid number (10-15 digits)";
    if (!form.gender) newErrors.gender = "Select a gender";
    if (form.subjects.length === 0)
      newErrors.subjects = "Select at least one subject";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Form data:", form);
      setSubmitted(true);
      setForm(initialForm);
      e.target.reset();
    } else {
      setSubmitted(false);
    }
  };

  const Error = ({ msg }) =>
    msg ? <p className="mt-1 text-xs text-red-600">{msg}</p> : null;

  const Label = ({ children, required }) => (
    <label className="mb-1 block text-sm font-medium text-gray-700">
      {children}
      {required && <span className="ml-0.5 text-red-500">*</span>}
    </label>
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-lg space-y-5 rounded-xl bg-white p-6 shadow-md sm:p-8"
      >
        <h1 className="text-3xl font-bold text-gray-900">Registration Form</h1>

        {submitted && (
          <p className="rounded-md bg-green-50 px-3 py-2 text-sm text-green-700">
            Registration submitted successfully.
          </p>
        )}

        {/* first & last name */}
        <div>
          <div className="mb-3">
            <Label required>First Name</Label>
            <input
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="Enter first name"
              className={inputClass}
            />
            <Error msg={errors.firstName} />
          </div>
          <div>
            <Label required>Last Name</Label>
            <input
              type="text"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Enter last name"
              className={inputClass}
            />
            <Error msg={errors.lastName} />
          </div>
        </div>

        {/* email */}
        <div>
          <Label required>Email</Label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter email"
            className={inputClass}
          />
          <Error msg={errors.email} />
        </div>

        {/* contact */}
        <div>
          <Label required>Contact</Label>
          <input
            type="tel"
            name="contact"
            value={form.contact}
            onChange={handleChange}
            placeholder="Enter mobile number"
            className={inputClass}
          />
          <Error msg={errors.contact} />
        </div>

        {/* gender radio buttons */}
        <fieldset>
          <legend className="mb-1 text-sm font-medium text-gray-700">
            Gender<span className="ml-0.5 text-red-500">*</span>
          </legend>
          <div className="flex gap-6">
            {["Male", "Female", "Other"].map((g) => (
              <label key={g} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={form.gender === g}
                  onChange={handleChange}
                  className="h-4 w-4 accent-blue-600"
                />
                {g}
              </label>
            ))}
          </div>
          <Error msg={errors.gender} />
        </fieldset>

        {/* best subject checkboxes */}
        <fieldset>
          <legend className="mb-1 text-sm font-medium text-gray-700">
            Your best subject<span className="ml-0.5 text-red-500">*</span>
          </legend>
          <div className="flex gap-6">
            {SUBJECTS.map((s) => (
              <label key={s} className="flex items-center gap-2 text-sm capitalize">
                <input
                  type="checkbox"
                  name="subjects"
                  value={s}
                  checked={form.subjects.includes(s)}
                  onChange={handleSubjectChange}
                  className="h-4 w-4 accent-blue-600"
                />
                {s}
              </label>
            ))}
          </div>
          <Error msg={errors.subjects} />
        </fieldset>

        {/* resume */}
        <div>
          <Label>Upload Resume</Label>
          <input
            type="file"
            name="resume"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}

            className="rounded-md border border-gray-300  px-5  py-1  block w-full text-sm text-gray-600 file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-blue-700 hover:file:bg-blue-100"
            
          />
        </div>

        {/* message */}
        <div>
          <Label>Your Message</Label>
          <textarea
            name="message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            placeholder="Enter your message here..."
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-blue-600 px-4 py-2.5 font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Layout;