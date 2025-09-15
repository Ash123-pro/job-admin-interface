import React from 'react';
import { useForm } from 'react-hook-form';
import { createJob } from '../api';
import { FaRupeeSign } from 'react-icons/fa';

export default function CreateJobModal({ open, onClose, onCreated }) {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues: { job_type: 'Full-time' }   
  });

  if (!open) return null;

  
  const onSubmit = async (data) => {
    const payload = {
      title: data.title,
      company: data.company,
      location: data.location,
      job_type: data.job_type,
      salary_min: data.salary_min ? Number(data.salary_min) : null,
      salary_max: data.salary_max ? Number(data.salary_max) : null,
      salary_range: data.salary_min && data.salary_max
        ? `₹${data.salary_min} - ₹${data.salary_max}`
        : null,
      application_deadline: data.application_deadline
        ? new Date(data.application_deadline).toISOString().split('T')[0]
        : null,
      description: data.description || null,
    };

    try {
      await createJob(payload);
      onCreated?.();
      onClose();
    } catch (err) {
      console.error("Error creating job:", err.response?.data || err.message);
      alert('Failed to create job');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Create Job Opening</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-grid">
         
            <div className="input-field">
              <label>Job Title</label>
              <input {...register('title', { required: true })} placeholder="Full Stack Developer" />
            </div>

          
            <div className="input-field">
              <label>Company Name</label>
              <input {...register('company', { required: true })} placeholder="Amazon, Microsoft, Swiggy" />
            </div>

            <div className="input-field">
              <label>Location</label>
              <select {...register('location', { required: true })}>
                <option value="">Choose Preferred Location</option>
                <option>Chennai</option>
                <option>Bengaluru</option>
                <option>Remote</option>
              </select>
            </div>

            <div className="input-field">
              <label>Job Type</label>
              <select {...register('job_type')}>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Internship</option>
              </select>
            </div>

            <div className="input-field">
              <label>Salary Range</label>
              <div className="salary-range">
                <div className="salary-input">
                  <FaRupeeSign />
                  <input type="number" placeholder="0" {...register('salary_min')} />
                </div>
                <div className="salary-input">
                  <FaRupeeSign />
                  <input type="number" placeholder="12,00,000" {...register('salary_max')} />
                </div>
              </div>
            </div>

         
            <div className="input-field">
              <label>Application Deadline</label>
              <input type="date" {...register('application_deadline')} />
            </div>

            <div className="input-field full-width">
              <label>Job Description</label>
              <textarea {...register('description')} placeholder="Please share a description to let the candidate know more about the job role" />
            </div>
          </div>

          {/* Footer */}
          <div className="modal-footer">
            <button type="button" className="btn-draft" onClick={() => alert('Draft saved (demo)')}>
              Save Draft ⌄
            </button>
            <div>
              <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn-publish" disabled={isSubmitting}>Publish »</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
