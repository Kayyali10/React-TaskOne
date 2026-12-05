function AccountCard ({account, onDeleteAccount}) {

    return (

        <div className="account-card">
         
         <h3>{account.customerName}</h3>
         <p>
            Account Number : {account.accountNumber} <br />
         </p>

         <p>
            Account Type : {account.accountType}
         </p>
          <button
                className="delete-btn"
                onClick={() => onDeleteAccount(account.id)}
            >
                Delete Account
            </button>

        </div>
    );
}

export default AccountCard ;