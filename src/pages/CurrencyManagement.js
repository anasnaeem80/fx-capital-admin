import React, { useState } from "react";
import { Edit, Trash2 } from "lucide-react";

const CurrencyManagement = () => {
  const [currencies] = useState([
    {
      id: 6,
      code: "BTC",
      name: "BTC",
      type: "Wallet currency",
      contract: "bc1qkqlp7z7b9t9y4ghm8d5agj2f0dbmayvxd",
      state: "Available",
      deposit: "Normal",
      withdraw: "Normal",
      feeType: "Percentage: 0.00%",
      coinFee: "0.00%",
      contractFee: "0.00%",
    },
    {
      id: 7,
      code: "ETH",
      name: "ETH",
      type: "Wallet currency",
      contract: "0x05k10h0zD1ed57a3c7b35f8d13f7ad5f05caaf",
      state: "Available",
      deposit: "Normal",
      withdraw: "Normal",
      feeType: "Percentage: 0.00%",
      coinFee: "0.00%",
      contractFee: "0.00%",
    },
    {
      id: 4,
      code: "USDT",
      name: "USDT",
      type: "Wallet currency",
      contract: "TLDy7yme42Znw1f1bX0X2skkL8KYnq6jy2k",
      state: "Available",
      deposit: "Normal",
      withdraw: "Normal",
      feeType: "Percentage: 0.00%",
      coinFee: "0.00%",
      contractFee: "0.00%",
    },
    {
      id: 12,
      code: "EOS",
      name: "EOS",
      type: "Wallet currency",
      contract: "",
      state: "Available",
      deposit: "Disable",
      withdraw: "Disable",
      feeType: "Percentage: 0.00%",
      coinFee: "0.00%",
      contractFee: "1.00%",
    },
    {
      id: 13,
      code: "DOGE",
      name: "DOGE",
      type: "Wallet currency",
      contract: "",
      state: "Available",
      deposit: "Disable",
      withdraw: "Disable",
      feeType: "Percentage: 0.00%",
      coinFee: "0.00%",
      contractFee: "1.00%",
    },
  ]);

  return (
    <div className='content'>
      <h1 className='page-title'>Currency Management</h1>

      <div className='card'>
        <div className='table-container'>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Code</th>
                <th>Name</th>
                <th>Type</th>
                <th>Contract address</th>
                <th>State</th>
                <th>Deposit</th>
                <th>Withdraw</th>
                <th>Fee type</th>
                <th>Coin-Coin fee</th>
                <th>Contract Fee</th>
                <th>Operate</th>
              </tr>
            </thead>
            <tbody>
              {currencies.map((currency) => (
                <tr key={currency.id}>
                  <td>{currency.id}</td>
                  <td>{currency.code}</td>
                  <td>{currency.name}</td>
                  <td>{currency.type}</td>
                  <td>{currency.contract || "Available"}</td>
                  <td>
                    <span
                      className={`status status-${currency.state.toLowerCase()}`}
                    >
                      {currency.state}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`status status-${currency.deposit.toLowerCase()}`}
                    >
                      {currency.deposit}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`status status-${currency.withdraw.toLowerCase()}`}
                    >
                      {currency.withdraw}
                    </span>
                  </td>
                  <td>{currency.feeType}</td>
                  <td>{currency.coinFee}</td>
                  <td>{currency.contractFee}</td>
                  <td>
                    <button className='btn btn-edit'>
                      <Edit size={16} />
                    </button>
                    <button className='btn btn-delete'>
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CurrencyManagement;
