
import React from 'react';
import { useForm } from 'react-hook-form';
import { Lock } from 'lucide-react';

import { Field } from '../ui/Field';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { SecurityData } from '../../types';

export const SecurityTab: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm<SecurityData>();
  const newPassword = watch('new password');

  const onSubmit = (data: SecurityData) => {
    console.log('Password change requested:', data);
    reset();
    alert('הסיסמה שונתה בהצלחה');
    
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center gap-3">
        <Lock className="w-5 h-5 text-purple-600" />
        <h2 className="text-xl font-semibold text-gray-900">אבטחה</h2>
      </div>

      <div className="rounded-lg border border-purple-200 bg-purple-50 p-4">
        <h3 className="mb-2 text-lg font-medium text-purple-900">שינוי סיסמה</h3>
        <p className="text-sm text-purple-700">
          לצורך אבטחת החשבון שלך, אנא הזיני את הסיסמה הנוכחית ואת הסיסמה החדשה.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-4">
        <Field label="סיסמה נוכחית" error={errors['current password']?.message} required>
          <Input
            type="password"
            placeholder="הזיני את הסיסמה הנוכחית"
            className={errors['current password'] ? 'border-red-500 bg-red-50' : ''}
            {...register('current password', { required: 'יש להזין את הסיסמה הנוכחית' })}
          />
        </Field>

        <Field
          label="סיסמה חדשה"
          error={errors['new password']?.message}
          required
          helperText="לפחות 8 תווים, כולל אות קטנה, אות גדולה ומספר"
        >
          <Input
            type="password"
            placeholder="הזיני סיסמה חדשה"
            className={errors['new password'] ? 'border-red-500 bg-red-50' : ''}
            {...register('new password', {
              required: 'יש להזין סיסמה חדשה',
              minLength: { value: 8, message: 'הסיסמה החדשה חייבת להכיל לפחות 8 תווים' },
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                message: 'הסיסמה חייבת להכיל אות קטנה, אות גדולה ומספר',
              },
            })}
          />
        </Field>

        <Field
          label="אימות סיסמה חדשה"
          error={errors['confirm new password']?.message}
          required
        >
          <Input
            type="password"
            placeholder="אשרי את הסיסמה החדשה"
            className={errors['confirm new password'] ? 'border-red-500 bg-red-50' : ''}
            {...register('confirm new password', {
              required: 'יש לאמת את הסיסמה החדשה',
              validate: (value) => value === newPassword || 'הסיסמאות אינן זהות',
            })}
          />
        </Field>

        <Button type="submit" className="w-full">
          עדכון סיסמה
        </Button>
      </form>
    </div>
  );
};
