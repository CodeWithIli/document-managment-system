declare global {
  interface Window {
    user?: any;
    roles?: any;
    rolesAndStatuses?: any;
    permission?: any;
    permissions?: any[];
  }
}

export function restoreWindowGlobals() {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const roles = JSON.parse(localStorage.getItem("roles") || "null");
    const rolesAndStatuses = JSON.parse(
      localStorage.getItem("rolesAndStatuses") || "null"
    );
    window.user = user;
    window.roles = roles;
    window.rolesAndStatuses = rolesAndStatuses;
    if (user && roles && user.userRoles && user.userRoles.length > 0) {
      window.permission = roles.find(
        (el: any) => el.id == user.userRoles[0]?.roleId
      )?.permissions?.[0];
      window.permissions = user.userRoles
        .map(
          (userRole: any) =>
            roles.find((role: any) => role.id == userRole.roleId)?.permissions
        )
        .flat()
        .filter(Boolean);
    } else {
      window.permission = undefined;
      window.permissions = [];
    }
  } catch (e) {
    window.user = undefined;
    window.roles = undefined;
    window.rolesAndStatuses = undefined;
    window.permission = undefined;
    window.permissions = [];
  }
}