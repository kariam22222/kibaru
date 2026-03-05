import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import { createJob } from '../../../utils/api';

const CATEGORIES = [
  { value: 'plumbing', label: 'Plumbing' },
  { value: 'electrical', label: 'Electrical Work' },
  { value: 'carpentry', label: 'Carpentry' },
  { value: 'painting', label: 'Painting & Decoration' },
  { value: 'masonry', label: 'Masonry & Construction' },
  { value: 'cleaning', label: 'Cleaning Services' },
  { value: 'gardening', label: 'Gardening & Landscaping' },
  { value: 'roofing', label: 'Roofing' },
  { value: 'tiling', label: 'Tiling & Flooring' },
  { value: 'general', label: 'General Repairs' },
];

const CreateJobModal = ({ isOpen, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    preferredDate: '',
    location: '',
    estimatedCost: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await createJob({
        ...formData,
        estimatedCost: formData.estimatedCost ? parseFloat(formData.estimatedCost) : undefined,
      });
      onSuccess();
      onClose();
      setFormData({
        title: '',
        description: '',
        category: '',
        preferredDate: '',
        location: '',
        estimatedCost: '',
      });
    } catch (err) {
      setError(err.message || 'Failed to create job');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h2 className="font-heading font-bold text-xl text-foreground">Post a New Job</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <Icon name="X" size={20} color="var(--color-muted-foreground)" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div className="p-4 bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-lg flex items-center gap-3">
              <Icon name="AlertCircle" size={18} />
              {error}
            </div>
          )}

          <Input
            label="Job Title"
            name="title"
            placeholder="e.g., Kitchen Sink Repair"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <Select
            label="Service Category"
            name="category"
            options={[{ value: '', label: 'Select a category' }, ...CATEGORIES]}
            value={formData.category}
            onChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
            required
          />

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Description
            </label>
            <textarea
              name="description"
              rows={4}
              placeholder="Describe what needs to be done..."
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Preferred Date"
              name="preferredDate"
              type="date"
              value={formData.preferredDate}
              onChange={handleChange}
            />

            <Input
              label="Estimated Budget (KES)"
              name="estimatedCost"
              type="number"
              placeholder="e.g., 5000"
              value={formData.estimatedCost}
              onChange={handleChange}
            />
          </div>

          <Input
            label="Location"
            name="location"
            placeholder="e.g., Machakos Town, Kaloleni Estate"
            value={formData.location}
            onChange={handleChange}
          />

          <div className="pt-4 flex gap-3">
            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={onClose}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              fullWidth
              loading={isLoading}
            >
              Post Job
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateJobModal;
