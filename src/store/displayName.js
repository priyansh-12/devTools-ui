// Name to greet the user with: full name, else username, else the part of the email before "@".
export const displayName = (user) =>
    user?.fullName?.trim() || user?.username?.trim() || user?.email?.split("@")[0] || "";
