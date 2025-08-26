
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Edit3, Save, X } from 'lucide-react';

import { Field } from '../ui/Field';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';
import { Button } from '../ui/Button';
import { ProfileData } from '../../types';


const EMPTY_DEFAULTS: ProfileData = {
  surname: '',
  'given name': '',
  email: '',
  phone: '',
  location: '',
  'organization name': '',
  'organization info': '',
};

export const ProfileTab: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileData>({ defaultValues: EMPTY_DEFAULTS });

  
  useEffect(() => {
  const raw = localStorage.getItem('profile-form');
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw) as Partial<ProfileData>;
    reset({ ...EMPTY_DEFAULTS, ...parsed });
  } catch (err) {
    console.warn('Failed to parse "profile-form" from localStorage', err);
    localStorage.removeItem('profile-form');
  }
}, [reset]);

  const onSubmit = (data: ProfileData) => {
    console.log('Profile updated:', data);
    localStorage.setItem('profile-form', JSON.stringify(data)); 
    setIsEditing(false);
  };

  const handleCancel = () => {
    const raw = localStorage.getItem('profile-form');
    reset(raw ? (JSON.parse(raw) as ProfileData) : EMPTY_DEFAULTS);
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">פרופיל אישי</h2>

        {!isEditing ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2"
          >
            <Edit3 className="w-4 h-4" />
            עריכה
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={handleSubmit(onSubmit)}
              className="flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              שמירה
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCancel}
              className="flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              ביטול
            </Button>
          </div>
        )}
      </div>

    
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="שם משפחה" error={errors.surname?.message} required>
            <Input
              placeholder="לוי"
              {...register('surname', { required: 'שם משפחה הוא שדה חובה' })}
              readOnly={!isEditing}
            />
          </Field>

          <Field label="שם פרטי" error={errors['given name']?.message} required>
            <Input
              placeholder="דנה"
              {...register('given name', { required: 'שם פרטי הוא שדה חובה' })}
              readOnly={!isEditing}
            />
          </Field>
        </div>

        <Field label="כתובת אימייל" error={errors.email?.message} required>
          <Input
            type="email"
            placeholder="name@domain.com"
            {...register('email', {
              required: 'אימייל הוא שדה חובה',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'אימייל לא תקין',
              },
            })}
            readOnly={!isEditing}  
          />
        </Field>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="מספר טלפון" error={errors.phone?.message} required>
            <Input
              placeholder="050-1234567"
              {...register('phone', {
                required: 'מספר טלפון הוא שדה חובה',
                pattern: {
                  value: /^[\d\s()+-]{7,20}$/, 
                  message: 'מספר טלפון לא תקין',
                },
              })}
              readOnly={!isEditing}
            />
          </Field>

          
          <Field label="מיקום" error={errors.location?.message} required>
            <Input
              placeholder="עיר/יישוב (כל ערך)"
              {...register('location', { required: 'בחירת מיקום היא חובה' })}
              readOnly={!isEditing}
            />
          </Field>
        </div>

        <Field label="שם הארגון">
          <Input
            placeholder="שם הארגון (אופציונלי)"
            {...register('organization name')}
            readOnly={!isEditing}
          />
        </Field>

        <Field label="מידע על הארגון">
          <TextArea
            rows={4}
            placeholder="תיאור חופשי (אופציונלי)"
            {...register('organization info')}
            readOnly={!isEditing}
          />
        </Field>
      </form>
    </div>
  );
};
