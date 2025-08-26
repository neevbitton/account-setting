
import React, { useState } from 'react';
import { Bell, Mail } from 'lucide-react';
import { Toggle } from '../ui/Toggle';
import { Button } from '../ui/Button';
import { Field } from '../ui/Field';

export const PreferencesTab: React.FC = () => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [hasChanges, setHasChanges] = useState(false);

  const handleNotificationChange = (checked: boolean) => {
    setEmailNotifications(checked);
    setHasChanges(true);
  };

  const handleSave = () => {
    console.log('Preferences saved:', { emailNotifications });
    setHasChanges(false);
    alert('ההעדפות נשמרו בהצלחה');
  };

  const handleReset = () => {
    setEmailNotifications(true);
    setHasChanges(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Bell className="w-5 h-5 text-purple-600" />
        <h2 className="text-xl font-semibold text-gray-900">העדפות</h2>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <Mail className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-medium text-gray-900">התראות</h3>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <Field helperText="כולל עדכונים על החשבון, שינויים בתשלומים והודעות חשובות מהמערכת.">
  <div className="flex items-center justify-between gap-4">
    <span className="text-sm font-medium text-gray-700">קבל התראות באימייל</span>
    <Toggle
      checked={emailNotifications}
      onChange={handleNotificationChange}
    />
  </div>
</Field>
          </div>
        </div>

        {hasChanges && (
          <div className="flex gap-2 mt-6 pt-4 border-t border-gray-200">
            <Button onClick={handleSave}>שמור שינויים</Button>
            <Button variant="ghost" onClick={handleReset}>ביטול שינויים</Button>
          </div>
        )}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">אודות התראות באימייל</h4>
        <div className="text-sm text-blue-800 space-y-1">
          <p>• התראות על פעילות חשבון חשובה</p>
          <p>• עדכונים על שינויים במנוי ובתשלומים</p>
          <p>• הודעות אבטחה והתחברות</p>
          <p>• עדכונים על תכונות חדשות במערכת</p>
        </div>
      </div>

      
    </div>
  );
};
