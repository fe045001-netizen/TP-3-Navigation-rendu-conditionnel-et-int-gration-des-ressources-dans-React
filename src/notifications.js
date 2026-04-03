import { useState } from "react";

function Notifications() {
  const [notifications, setNotifications] = useState(3); 
  return (
    <div>
      {notifications > 0 && <p>Vous avez des notifications ({notifications})</p>}
    </div>
  );
}

export default Notifications;