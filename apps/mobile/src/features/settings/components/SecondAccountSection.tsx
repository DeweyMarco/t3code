import { openBrowserAsync } from "expo-web-browser";
import { useGT } from "gt-react-native";
import { createSecondAccountLauncher } from "./second-account";

import * as Dialog from "../../../components/ui/Dialog";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

const launch = createSecondAccountLauncher((url) =>
  openBrowserAsync(url, { dismissButtonStyle: "done" }),
);

export function SecondAccountSection() {
  const gt = useGT();
  async function openAccount() {
    if ((await launch()) === "failed") {
      Dialog.alert(
        gt`Couldn’t open the browser`,
        gt`Try again or open app.t3.codes in your browser.`,
      );
    }
  }

  return (
    <SettingsSection
      footer={gt`Sign in with your other account in the browser. Check the account before starting a task. Closing the browser keeps this app signed in. To sign out of the second account, use its web profile.`}
    >
      <SettingsRow
        icon="globe"
        label={gt`Open a second account`}
        value={gt`T3 Code in the browser`}
        valuePosition="below"
        onPress={() => void openAccount()}
      />
    </SettingsSection>
  );
}
