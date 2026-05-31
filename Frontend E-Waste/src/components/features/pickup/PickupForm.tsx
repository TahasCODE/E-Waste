import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Plus, Trash2, Upload } from 'lucide-react';
import Button from '../../ui/Button';
import Input from '../../ui/Input';
import { WasteCategory } from '../../../types';
import axios from 'axios';

const PickupForm: React.FC = () => {
  const [items, setItems] = useState([{ id: '1', category: 'electronics' as WasteCategory, description: '', quantity: 1 }]);
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'waste_products');

    try {
      setUploadingPhoto(true);
      const res = await axios.post(
        'https://api.cloudinary.com/v1_1/dtipim18j/image/upload',
        formData
      );
      setPhotos((prev) => [...prev, res.data.secure_url]);
    } catch (error) {
      console.error('Photo upload failed:', error);
      alert('Photo upload failed. Please try again.');
    } finally {
      setUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const addItem = () => {
    const newItem = {
      id: Math.random().toString(),
      category: 'electronics' as WasteCategory,
      description: '',
      quantity: 1
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const updateItem = (id: string, field: string, value: string | number) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const storedUser = localStorage.getItem('user');
      const user = storedUser ? JSON.parse(storedUser) : null;

      await axios.post('http://localhost:5000/api/pickup', {
        userId: user?._id,
        address,
        scheduledDate: date,
        scheduledTimeSlot: timeSlot,
        notes,
        photos,
      });

      alert('Pickup request submitted successfully!');

      // Reset form
      setItems([{ id: '1', category: 'electronics' as WasteCategory, description: '', quantity: 1 }]);
      setDate('');
      setTimeSlot('');
      setAddress('');
      setNotes('');
      setPhotos([]);
    } catch (err) {
      console.error('Failed to submit pickup:', err);
      alert('Failed to submit pickup request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-6 text-gray-900">Schedule an E-Waste Pickup</h2>

      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          {/* Items Section */}
          <div>
            <h3 className="text-lg font-medium mb-4 text-gray-800">Items to be picked up</h3>

            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={item.id} className="flex flex-col md:flex-row gap-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <div className="flex-grow md:w-1/3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Category
                    </label>
                    <select
                      className="w-full rounded-md border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200"
                      value={item.category}
                      onChange={(e) => updateItem(item.id, 'category', e.target.value)}
                    >
                      <option value="electronics">Electronics</option>
                      <option value="batteries">Batteries</option>
                      <option value="appliances">Appliances</option>
                      <option value="computers">Computers</option>
                      <option value="mobile_devices">Mobile Devices</option>
                      <option value="peripherals">Peripherals</option>
                      <option value="others">Others</option>
                    </select>
                  </div>

                  <div className="flex-grow md:w-1/2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g., Old laptop, broken TV"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                      fullWidth
                    />
                  </div>

                  <div className="md:w-24">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Quantity
                    </label>
                    <Input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value))}
                      fullWidth
                    />
                  </div>

                  <div className="flex items-end">
                    <button
                      type="button"
                      className="text-red-500 hover:text-red-700 p-2"
                      onClick={() => removeItem(item.id)}
                      disabled={items.length <= 1}
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <Button
              type="button"
              variant="outline"
              className="mt-4"
              onClick={addItem}
              icon={<Plus className="h-4 w-4" />}
            >
              Add Another Item
            </Button>
          </div>

          {/* Pickup Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Input
                label="Pickup Date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                startIcon={<Calendar className="h-5 w-5" />}
                required
                fullWidth
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Preferred Time Slot
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500">
                  <Clock className="h-5 w-5" />
                </div>
                <select
                  className="pl-10 w-full rounded-md border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  required
                >
                  <option value="">Select a time slot</option>
                  <option value="09:00-12:00">Morning (9AM - 12PM)</option>
                  <option value="13:00-16:00">Afternoon (1PM - 4PM)</option>
                  <option value="17:00-20:00">Evening (5PM - 8PM)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Address */}
          <div>
            <Input
              label="Pickup Address"
              type="text"
              placeholder="Enter your complete address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              startIcon={<MapPin className="h-5 w-5" />}
              required
              fullWidth
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Additional Notes (Optional)
            </label>
            <textarea
              className="w-full rounded-md border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200"
              placeholder="Any special instructions or details we should know..."
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>
          </div>

          {/* Photo Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Photos <span className="text-gray-400 font-normal">(Optional — helps the rider identify your items)</span>
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {photos.map((url, index) => (
                <div key={index} className="relative">
                  <img
                    src={url}
                    alt={`Pickup photo ${index + 1}`}
                    className="w-full h-24 object-cover rounded-lg border border-gray-200"
                  />
                  <button
                    type="button"
                    onClick={() => removePhoto(index)}
                    className="absolute top-1 right-1 p-0.5 bg-red-500 text-white rounded-full hover:bg-red-600"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
              {photos.length < 5 && (
                <label className="w-full h-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-500 hover:border-green-500 hover:text-green-600 cursor-pointer transition-colors">
                  {uploadingPhoto ? (
                    <span className="text-xs text-center px-1">Uploading…</span>
                  ) : (
                    <>
                      <Upload className="h-6 w-6 mb-1" />
                      <span className="text-xs">Add Photo</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    disabled={uploadingPhoto}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            <p className="text-xs text-gray-400 mt-1">Up to 5 photos · JPG or PNG</p>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Schedule Pickup'}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PickupForm;
