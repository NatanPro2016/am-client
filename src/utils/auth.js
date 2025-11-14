export const isAuthenticated = () => {
    return !!localStorage.getItem("token"); // or any auth state
};