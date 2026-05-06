import React, { useState } from 'react';
import InputField from '../components/forms/InputField';
import SelectField from '../components/forms/SelectField';
import TextAreaField from '../components/forms/TextAreaField';
import FileUploadField from '../components/forms/FileUploadField';
import FormButton from '../components/forms/FormButton';

const SERVICE_OPTIONS = [
  'Legal Basement Construction',
  'Kitchen Renovation',
  'Bathroom Renovation',
  'Flooring Installation',
  'Framing & Drywall',
  'Painting',
  'Separate Entrance Construction',
  'General Home Renovations',
];

const PROPERTY_TYPES = [
  { label: 'Residential', value: 'Residential' },
  { label: 'Commercial', value: 'Commercial' },
];

const initialState = {
  fullName: '',
  phone: '',
  email: '',
  service: '',
  propertyType: '',
  address: '',
  preferredDate: '',
  message: '',
  file: null,
  honeypot: '',
};

const QuoteRequest: React.FC = () => {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [failure, setFailure] = useState('');

  const validate = () => {
    const errs: any = {};
    if (!form.fullName.trim()) errs.fullName = 'Full Name is required.';
    if (!form.phone.trim()) errs.phone = 'Phone Number is required.';
    if (!form.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.email = 'Valid Email is required.';
    if (!form.service) errs.service = 'Service Needed is required.';
    if (form.message && form.message.length > 1000) errs.message = 'Message too long (max 1000 chars).';
    return errs;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, files } = e.target as any;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSelect = (name: string, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setFailure('');
    setSuccess(false);
    if (form.honeypot) return; // spam bot
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    try {
      // API call will be implemented in integration step
      // await quoteService.submitQuote(form);
      setSuccess(true);
      setForm(initialState);
    } catch (err: any) {
      setFailure('Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-2 text-center">Request a Free Quote</h1>
      <p className="mb-8 text-center text-gray-600 dark:text-gray-300">Fill out the form below and our team will contact you soon.</p>
      <form onSubmit={handleSubmit} className="space-y-6" autoComplete="off" noValidate>
        {/* Honeypot */}
        <input type="text" name="honeypot" value={form.honeypot} onChange={handleChange} className="hidden" tabIndex={-1} autoComplete="off" />
        <InputField
          label="Full Name"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          error={errors.fullName}
          required
        />
        <InputField
          label="Phone Number"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          error={errors.phone}
          required
        />
        <InputField
          label="Email Address"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          required
        />
        <SelectField
          label="Service Needed"
          name="service"
          value={form.service}
          options={SERVICE_OPTIONS.map((s) => ({ label: s, value: s }))}
          onChange={handleSelect}
          error={errors.service}
          required
        />
        <SelectField
          label="Property Type"
          name="propertyType"
          value={form.propertyType}
          options={PROPERTY_TYPES}
          onChange={handleSelect}
        />
        <InputField
          label="Address / City"
          name="address"
          value={form.address}
          onChange={handleChange}
        />
        <InputField
          label="Preferred Service Date"
          name="preferredDate"
          type="date"
          value={form.preferredDate}
          onChange={handleChange}
        />
        <TextAreaField
          label="Project Details / Message"
          name="message"
          value={form.message}
          onChange={handleChange}
          error={errors.message}
          maxLength={1000}
        />
        <FileUploadField
          label="File Upload (optional)"
          name="file"
          onChange={handleChange}
          accept=".jpg,.jpeg,.png,.pdf"
        />
        {failure && <div className="text-red-600 text-sm">{failure}</div>}
        {success && <div className="text-green-600 text-sm">Thank you! Your request has been submitted.</div>}
        <FormButton loading={loading} disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Request'}
        </FormButton>
      </form>
    </div>
  );
};

export default QuoteRequest;
