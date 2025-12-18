export const validate = (formData) => {
    const newErrors = {};

    // Name
    // if (!formData.name.trim()) {
    //   newErrors.name = "Name is required";
    // } else if (formData.name.length < 3) {
    //   newErrors.name = "Name must be at least 3 characters";
    // }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    // Password
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    console.log(newErrors)

    return Object.keys(newErrors).length === 0;
}