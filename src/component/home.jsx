import React from "react";
import { useState , useEffect } from "react";
import './home.css'

export default function Home() {

    const[data , setData] =useState([])

    async function getdata(){
        try {
      const response = await fetch("http://192.168.13.24:3000/api/ips");
      console.log("Fetch response status:", response.status);
      
      const result = await response.json();
      
      // لو الداتا جاية كـ objects من السيرفر بعد التعديل
      if (result[0] && typeof result[0] === 'object' && !Array.isArray(result[0])) {
        console.log("✅ Data is objects");
        setData(result);
      } 
      // لو لسة array of arrays
      else if (result[0] && Array.isArray(result[0])) {
        console.log("⚠️ Converting array of arrays to objects");
        const converted = result.map(row => ({
          USER_ID: row[0],
          EMP_NAME: row[1],
          SECTOR: row[2],
          PC_IP: row[3],
          PC_MAC: row[4],
          PC_NAME: row[5],
          PC_DOMAIN_NAME: row[6],
          PC_SWITCH: row[7],
          WINDOWS_VERSION: row[8],
          PC_MARK: row[9],
          PC_SPESC: row[10],
          PC_STATUS: row[11],
          START_WORK_DATE: row[12],
          IP_RANGE: row[13],
          ANTIVIRUS: row[15]
        }));
        setData(converted);

      }
      else {
        setData([]);
      }
    } 
    catch (error) {
      console.error("Fetch error:", error);
      setData([]);
    }

    }

    useEffect(() => {
        getdata();
    }, []);
    

return (
  <>
    <div className="container">
      <h1 className="title">Employee IP List</h1>

      <div className="table-container">
        <table className="employee-table">
          <thead>
            <tr>
              <th>USER_ID</th>
              <th>EMP_NAME</th>
              <th>SECTOR</th>
              <th>PC_IP</th>
              <th>PC_MAC</th>
              <th>PC_NAME</th>
              <th>PC_DOMAIN_NAME</th>
              <th>PC_SWITCH</th>
              <th>WINDOWS_VERSION</th>
              <th>PC_MARK</th>
              <th>PC_SPESC</th>
              <th>PC_STATUS</th>
              <th>START_WORK_DATE</th>
              <th>IP_RANGE</th>
              <th>ANTIVIRUS</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <td>{item.USER_ID}</td>
                <td>{item.EMP_NAME}</td>
                <td>{item.SECTOR}</td>
                <td>{item.PC_IP}</td>
                <td>{item.PC_MAC}</td>
                <td>{item.PC_NAME}</td>
                <td>{item.PC_DOMAIN_NAME}</td>
                <td>{item.PC_SWITCH}</td>
                <td>{item.WINDOWS_VERSION}</td>
                <td>{item.PC_MARK}</td>
                <td>{item.PC_SPESC}</td>
                <td>{item.PC_STATUS}</td>
                <td>{item.START_WORK_DATE}</td>
                <td>{item.IP_RANGE}</td>
                <td>{item.ANTIVIRUS}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </>
);
}