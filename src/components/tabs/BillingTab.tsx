
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CreditCard, Calendar, DollarSign, Edit3 } from 'lucide-react';

import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Field } from '../ui/Field';
import { BillingData } from '../../types';


const STORAGE_KEY = 'mock-billing';

const DEFAULT_BILLING: BillingData = {
  createdAt: '2023-01-15T10:30:00Z',
  'total sum': 299.99,
  'payment date': '2024-01-01T00:00:00Z',
  'split across months': 12,
  'subscribed at': '2023-01-15T10:30:00Z',
  'subscribed exp': '2025-01-15T10:30:00Z',
  cardBrand: 'Visa',
  cardLast4: '4242',
  cardExpiry: '12/26',
};

function detectBrand(digits: string): string {
  if (digits.startsWith('4')) return 'Visa';
  if (/^5[1-5]/.test(digits)) return 'Mastercard';
  if (/^3[47]/.test(digits)) return 'American Express';
  if (/^6/.test(digits)) return 'Discover';
  return 'Card';
}

type PaymentForm = {
  cardNumber: string;
  cardHolder: string;
  expiry: string; // MM/YY
  cvv: string;
};

export const BillingTab: React.FC = () => {
  const [isUpdatingPayment, setIsUpdatingPayment] = useState(false);
  const [billing, setBilling] = useState<BillingData>(DEFAULT_BILLING);

  
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      setBilling(JSON.parse(raw) as BillingData);
    } catch (err) {
      console.warn('Failed to parse mock billing from localStorage', err);
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);


  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(billing));
  }, [billing]);

  const {
    register: registerPay,
    handleSubmit: handleSubmitPay,
    formState: { errors: payErrors },
    reset: resetPay,
  } = useForm<PaymentForm>({
    defaultValues: { cardNumber: '', cardHolder: '', expiry: '', cvv: '' },
  });

  const formatDate = (dateString: string) =>
    new Intl.DateTimeFormat('he-IL', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(dateString));

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('he-IL', {
      style: 'currency',
      currency: 'ILS',
    }).format(amount);

  const handleUpdatePayment = (data: PaymentForm) => {
    const digits = data.cardNumber.replace(/\D/g, '');
    setBilling((prev) => ({
      ...prev,
      cardBrand: detectBrand(digits),
      cardLast4: digits.slice(-4) || prev.cardLast4,
      cardExpiry: data.expiry || prev.cardExpiry,
    }));
    setIsUpdatingPayment(false);
    resetPay();
    alert('אמצעי התשלום עודכן בהצלחה');
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center gap-3">
        <DollarSign className="w-5 h-5 text-purple-600" />
        <h2 className="text-xl font-semibold text-gray-900">חיוב ותשלומים</h2>
      </div>

     
      <div className="rounded-lg border border-purple-200 bg-gradient-to-r from-purple-50 to-indigo-50 p-6">
        <h3 className="mb-4 text-lg font-medium text-purple-900">פרטי החשבון</h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <div>
              <span className="text-sm font-medium text-gray-600">תאריך יצירת החשבון</span>
              <p className="text-gray-900">{formatDate(billing.createdAt)}</p>
            </div>

            <div>
              <span className="text-sm font-medium text-gray-600">סכום כולל</span>
              <p className="text-2xl font-bold text-purple-600">
                {formatCurrency(billing['total sum'])}
              </p>
            </div>

            <div>
              <span className="text-sm font-medium text-gray-600">תאריך תשלום</span>
              <p className="text-gray-900">{formatDate(billing['payment date'])}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <span className="text-sm font-medium text-gray-600">פריסה על פני חודשים</span>
              <p className="text-gray-900">{billing['split across months']} חודשים</p>
            </div>

            <div>
              <span className="text-sm font-medium text-gray-600">תאריך הרשמה למנוי</span>
              <p className="text-gray-900">{formatDate(billing['subscribed at'])}</p>
            </div>

            <div>
              <span className="text-sm font-medium text-gray-600">תאריך פקיעת המנוי</span>
              <p className="text-gray-900">{formatDate(billing['subscribed exp'])}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Method */}
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">אמצעי תשלום</h3>

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (isUpdatingPayment) resetPay();
              setIsUpdatingPayment((v) => !v);
            }}
            className="flex items-center gap-2"
          >
            <Edit3 className="h-4 w-4" />
            {isUpdatingPayment ? 'ביטול' : 'עדכון'}
          </Button>
        </div>

        {!isUpdatingPayment ? (
          <div className="flex items-center gap-4 rounded-lg bg-gray-50 p-4">
            <CreditCard className="h-8 w-8 text-gray-600" />
            <div>
              <p className="font-medium text-gray-900">
                {billing.cardBrand} •••• {billing.cardLast4}
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>תוקף :  {billing.cardExpiry}</span>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitPay(handleUpdatePayment)} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field label="מספר כרטיס" error={payErrors.cardNumber?.message} required>
                <Input
                  placeholder="1234 5678 9012 3456"
                  inputMode="numeric"
                  className={payErrors.cardNumber ? 'border-red-500 bg-red-50' : ''}
                  {...registerPay('cardNumber', {
                    required: 'שדה חובה',
                    pattern: { value: /^[\d\s-]{13,23}$/, message: 'מספר כרטיס לא תקין' },
                  })}
                />
              </Field>

              <Field label="שם בעל הכרטיס" error={payErrors.cardHolder?.message} required>
                <Input
                  placeholder="כמו שמופיע על הכרטיס"
                  className={payErrors.cardHolder ? 'border-red-500 bg-red-50' : ''}
                  {...registerPay('cardHolder', {
                    required: 'שדה חובה',
                    minLength: { value: 2, message: 'שם קצר מדי' },
                  })}
                />
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Field label="תאריך תפוגה" error={payErrors.expiry?.message} required>
                <Input
                  placeholder="MM/YY"
                  className={payErrors.expiry ? 'border-red-500 bg-red-50' : ''}
                  {...registerPay('expiry', {
                    required: 'שדה חובה',
                    pattern: { value: /^(0[1-9]|1[0-2])\/\d{2}$/, message: 'פורמט לא תקין (MM/YY)' },
                  })}
                />
              </Field>

              <Field label="קוד CVV" error={payErrors.cvv?.message} required>
                <Input
                  placeholder="123"
                  inputMode="numeric"
                  maxLength={4}
                  className={payErrors.cvv ? 'border-red-500 bg-red-50' : ''}
                  {...registerPay('cvv', {
                    required: 'שדה חובה',
                    pattern: { value: /^\d{3,4}$/, message: 'CVV לא תקין' },
                  })}
                />
              </Field>
            </div>

            <div className="flex gap-2">
              <Button type="submit">שמור אמצעי תשלום</Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setIsUpdatingPayment(false);
                  resetPay();
                }}
              >
                ביטול
              </Button>
            </div>
          </form>
        )}
      </div>

      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
        <p className="text-sm text-yellow-800">
          <strong>שימו לב:</strong> כל השינויים באמצעי התשלום ייכנסו לתוקף החל מהחיוב הבא.
        </p>
      </div>
    </div>
  );
};
