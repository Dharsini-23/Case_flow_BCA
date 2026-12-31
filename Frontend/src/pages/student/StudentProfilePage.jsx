
import { useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  GraduationCap,
  IdCard,
  CalendarDays,
  Building2,
  Pencil,
  Save,
  X,
  ShieldCheck,
} from "lucide-react";

function StudentProfilePage() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Dharsini",
    registerNumber: "BCA23001",
    email: "dharsini@example.com",
    phone: "9876543210",
    department: "Bachelor of Computer Applications",
    className: "III BCA - A",
    academicYear: "2026 - 2027",
   institution: "National College",
  });

  const [editedProfile, setEditedProfile] = useState(profile);
  const [saved, setSaved] = useState(false);

  const handleChange = (event) => {
    setEditedProfile({
      ...editedProfile,
      [event.target.name]: event.target.value,
    });
    setSaved(false);
  };

  const handleEdit = () => {
    setEditedProfile(profile);
    setIsEditing(true);
    setSaved(false);
  };

  const handleSave = (event) => {
    event.preventDefault();
    setProfile(editedProfile);
    setIsEditing(false);
    setSaved(true);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  const details = [
    {
      label: "Register Number",
      value: profile.registerNumber,
      icon: IdCard,
    },
    {
      label: "Email Address",
      value: profile.email,
      icon: Mail,
    },
    {
      label: "Phone Number",
      value: profile.phone,
      icon: Phone,
    },
    {
      label: "Department",
      value: profile.department,
      icon: Building2,
    },
    {
      label: "Class",
      value: profile.className,
      icon: GraduationCap,
    },
    {
      label: "Academic Year",
      value: profile.academicYear,
      icon: CalendarDays,
    },
  ];

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-indigo-600">
            Student Account
          </p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            My Profile
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            View and manage your academic profile information.
          </p>
        </div>

        {!isEditing && (
          <button
            onClick={handleEdit}
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            <Pencil size={17} />
            Edit Profile
          </button>
        )}
      </div>

      {saved && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
          Profile updated successfully.
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-gradient-to-r from-indigo-600 to-violet-700 p-7 text-white">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white/30 bg-white text-indigo-700">
              <UserRound size={38} />
            </div>

            <div className="text-center sm:text-left">
              <h3 className="text-2xl font-bold">{profile.name}</h3>
              <p className="mt-1 text-sm text-indigo-100">
                {profile.registerNumber}
              </p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                <ShieldCheck size={14} />
                Student Account
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-6">
              <h3 className="text-lg font-bold text-slate-900">
                Edit Personal Information
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  ["name", "Full Name", "text"],
                  ["email", "Email Address", "email"],
                  ["phone", "Phone Number", "tel"],
                  ["registerNumber", "Register Number", "text"],
                ].map(([name, label, type]) => (
                  <div key={name}>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      {label}
                    </label>
                    <input
                      type={type}
                      name={name}
                      value={editedProfile[name]}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  <Save size={17} />
                  Save Changes
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <X size={17} />
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <h3 className="mb-6 text-lg font-bold text-slate-900">
                Academic & Personal Information
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                {details.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4"
                    >
                      <div className="rounded-lg bg-indigo-100 p-2.5 text-indigo-600">
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-500">
                          {item.label}
                        </p>
                        <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
                <div className="flex items-center gap-3">
                  <Building2 className="text-indigo-600" size={21} />
                  <div>
                    <p className="text-xs font-medium text-indigo-600">
                      Institution
                    </p>
                    <p className="mt-1 text-sm font-bold text-indigo-900">
                      {profile.institution}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <button
                  onClick={handleEdit}
                  className="flex items-center gap-2 rounded-xl border border-indigo-200 px-5 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
                >
                  <Pencil size={17} />
                  Edit My Details
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <p className="text-xs text-slate-400">
        This is currently a frontend demonstration. Profile changes are stored
        temporarily and will reset when the page is refreshed.
      </p>
    </div>
  );
}

export default StudentProfilePage;
