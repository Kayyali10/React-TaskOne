import { useState } from "react";

function AddAccountForm({ onAddAccount }) {
    const [formData, setFormData] = useState({
        customerName: "",
        accountNumber: "",
        accountType: ""
    });

    
    const handleChange = (e) => {
        setFormData((prev) => ({

            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddAccount(formData);
        setFormData({
            customerName: "",
            accountNumber: "",
            accountType: ""
        });
    };

    return (
        <form className="account-form" onSubmit={handleSubmit}>
            <h2>Add New Account</h2>

            <label>Customer Name:</label>
            <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                required
            />
            <label>Account Number</label>
            <input
                type="text"
                name="accountNumber"
                value={formData.accountNumber}
                onChange={handleChange}
                placeholder="Enter account number"
                required
            />

            <label>Account Type</label>
            <select
                name="accountType"
                value={formData.accountType}
                onChange={handleChange}
                required
            >
                <option value="">Select Account Type</option>
                <option value="Savings">Savings</option>
                <option value="Current">Current</option>
                <option value="Student accounts">Student accounts</option>
                <option value="Business">Business</option>
            </select>

            <button type="submit" className="add-btn">
                Add Account
            </button>


        </form>

    );

}

export default AddAccountForm;