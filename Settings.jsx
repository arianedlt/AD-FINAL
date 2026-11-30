import BusinessInformation from "../components/settings/BusinessInformation.jsx";
import AccountSettings from "../components/settings/AccountSettings.jsx";
import SecuritySettings from "../components/settings/SecuritySettings.jsx";

export default function Settings({
  businessInfo,
  onBusinessInfoChange,
  accountPreferences,
  onAccountPreferencesChange,
  twoFactorEnabled,
  onTwoFactorChange,
}) {
  return (
    <>
      <header className="page-header">
        <div><p className="eyebrow">Workspace</p><h1>Settings</h1></div>
      </header>
      <div className="settings-grid">
        <BusinessInformation value={businessInfo} onChange={onBusinessInfoChange} />
        <AccountSettings value={accountPreferences} onChange={onAccountPreferencesChange} />
        <SecuritySettings twoFactorEnabled={twoFactorEnabled} onTwoFactorChange={onTwoFactorChange} />
      </div>
    </>
  );
}
