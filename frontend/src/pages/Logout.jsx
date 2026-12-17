
const API_URL = import.meta.env.VITE_BACKEND_API_URL;

const Logout = () => {

    const handleLogout = async () => {
        try {
            const response = await fetch(`${API_URL}/api/auth/logout`, {
                method: "POST",
                credentials: "include"
            });

            const data = await response.json();

            if (!response.ok) {
                window.location.href = "./auth";
                throw new Error(data.message || "Logout failed");
            }

            window.location.href = "./auth";

        } catch (error) {
            console.log("Logout error:", error.message);
        }
    };

    handleLogout();

    return (
        <>
            <p>Authorized: Logout</p>
        </>
    );
};

export default Logout;
