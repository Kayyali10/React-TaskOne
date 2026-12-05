import { useState , useEffect  } from "react";

import initState from "../data/initialState";
import AccountCard from "./AccountCard";
import AddAccountForm from "./AddAccountForm";

function Main() {

    const [state, setState] = useState(() => {

    const savedData = localStorage.getItem("bankState");

    if (savedData) {
        try {
            return JSON.parse(savedData);
        } catch {
            return initState;
        }
    }

    return initState;
});

useEffect(() => {

    localStorage.setItem(
        "bankState",
        JSON.stringify(state)
    );

}, [state]);



    // Add Account
    const addAccount = (accountData) => {

        const newAccount = {
            id: crypto.randomUUID(),
            ...accountData
        };

        setState((prevState) => ({
            ...prevState,
            accounts: [...prevState.accounts, newAccount],
            numberOfAccounts: prevState.numberOfAccounts + 1
        }));
    };

    // Delete Account
    const deleteAccount = (id) => {

        setState((prevState) => {

            const updatedAccounts = prevState.accounts.filter(
                (account) => account.id !== id
            );

            return {
                ...prevState,
                accounts: updatedAccounts,
                numberOfAccounts: updatedAccounts.length
            };
        });
    };

    return (
        <main className="main">

            <AddAccountForm onAddAccount={addAccount} />

            <h2>Bank Accounts</h2>

            <p className="accounts-count">
                Total Accounts: {state.numberOfAccounts}
            </p>

            <div className="accounts-container">

                {state.accounts.map((account) => (
                    <AccountCard
                        key={account.id}
                        account={account}
                        onDeleteAccount={deleteAccount}
                    />
                ))}

            </div>

            {state.accounts.length === 0 && (
                <p className="empty-message">
                    No accounts available.
                </p>
            )}

        </main>
    );
}

export default Main;