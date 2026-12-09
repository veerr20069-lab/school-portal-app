// components/admin/BrandingEditor.tsx - Professional Branding Management
"use client";

import { useState } from "react";
import { usePortal } from "../../context/PortalContext";
import { SchoolSettings } from "../../types/portal";

export function BrandingEditor() {
  const { settings, updateSettings } = usePortal();
  const [formData, setFormData] = useState<SchoolSettings>(settings);
  const [preview, setPreview] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(formData);
    alert("Branding updated successfully!");
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, logoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, bannerUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">School Branding & Identity</h2>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={preview}
            onChange={(e) => setPreview(e.target.checked)}
            className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
          />
          <span className="text-sm text-slate-600">Live Preview</span>
        </label>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">School Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Tagline / Motto</label>
            <input
              type="text"
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Academic Year</label>
            <input
              type="text"
              value={formData.academicYear}
              onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
              className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Theme Color</label>
            <input
              type="color"
              value={formData.accentColor}
              onChange={(e) => setFormData({ ...formData, accentColor: e.target.value })}
              className="w-full h-12 border border-slate-300 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">School Logo</label>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center overflow-hidden bg-slate-50">
                {formData.logoUrl ? (
                  <img src={formData.logoUrl} alt="Logo Preview" className="w-full h-full object-contain" />
                ) : (
                  <span className="text-slate-400 text-xs">No Logo</span>
                )}
              </div>
              <input type="file" accept="image/*" onChange={handleLogoChange} className="sr-only" id="logo-upload" />
              <label htmlFor="logo-upload" className="bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-700 transition">
                Upload Logo
              </label>
            </div>
            <p className="text-xs text-slate-500 mt-1">Recommended: 200x200px, PNG/SVG with transparent background</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Hero Banner Image</label>
            <div className="w-full h-32 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center overflow-hidden bg-slate-50 relative">
              {formData.bannerUrl ? (
                <img src={formData.bannerUrl} alt="Banner Preview" className="w-full h-full object-cover" />
              ) : (
                <span className="text-slate-400 text-xs">No Banner</span>
              )}
              <input type="file" accept="image/*" onChange={handleBannerChange} className="sr-only" id="banner-upload" />
            </div>
            <label htmlFor="banner-upload" className="mt-2 block bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-700 transition w-fit">
              Upload Banner
            </label>
            <p className="text-xs text-slate-500 mt-1">Recommended: 1920x400px, JPG/PNG</p>
          </div>
        </div>

        {preview && (
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h3 className="font-medium mb-3">Live Preview</h3>
            <div className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded">
              <img src={formData.logoUrl} alt="Logo" className="w-12 h-12 object-contain" />
              <div>
                <h4 className="font-bold text-slate-800">{formData.name}</h4>
                <p className="text-sm text-slate-500">{formData.tagline}</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-4 justify-end pt-4 border-t border-slate-200">
          <button type="button" onClick={() => setFormData(settings)} className="px-6 py-2 border border-slate-300 rounded-lg hover:bg-slate-50">
            Reset to Default
          </button>
          <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
            Save Branding
          </button>
        </div>
      </form>
    </div>
  );
}
