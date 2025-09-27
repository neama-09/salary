import React, { useState } from 'react'
import Report from './Report';

function CalculateSalary() {
    const [basicSalary,setBasicSalary] = useState(0);
    const [DA,setDA] = useState(0);
    const [Special_allowance,setSpecial_allowance] = useState(0);
    const [HRA,setHRA] = useState(0);
    const [totalSalary,setTotalSalary] = useState(0);
    const [grade,setGrade] = useState()
    const [x,setX] = useState(0)
    const [bonus,setBonus] = useState(0)
    const handleSubmit = (e)=>{
        e.preventDefault()
        console.log(basicSalary)
        if (basicSalary === 0){
            alert("Enter salary other than 0!!")
        }
        const d = 0.3 * basicSalary;
        console.log(d)
        setDA((p)=>(d));
        const hr = 0.1 * basicSalary;
        setHRA(hr);
        console.log(hr)
        console.log(typeof(DA))
        console.log(typeof(HRA))
        const sa = 0.05 * basicSalary;
        setSpecial_allowance(sa);
        console.log(`Da is ${DA}`)
        console.log(`hra is ${HRA}`)
        console.log(`special allowance is ${Special_allowance}`)
        const t = d+hr+sa+Number(basicSalary)
        setTotalSalary(t)
    }

    const handleChange = (e)=>{
        let s = e.target.value;
        console.log(s)
        setBasicSalary(s)
    }

    const handleCheckGrade = ()=>{
        if ((totalSalary < 20000) && (totalSalary > 10000)){
            setGrade('A')
        }else if ((totalSalary < 30000) && (totalSalary > 200001)){
            setGrade('B')
        }else if ((totalSalary < 40000) && (totalSalary > 30001)){
            setGrade('C')
        }else if (totalSalary > 40000){
            setGrade ("EXC")
        }
    }
    const handleBonus = ()=>{
        if (grade === "A"){
            const bonus = 0.15 * basicSalary;
            const x = totalSalary+bonus;
            setX(x)
            setBonus(bonus)
        }else if (grade === "B"){
            const bonus = 0.12 * basicSalary;
            const x = totalSalary+bonus;
            setX(x)
            setBonus(bonus)
        }else if (grade === "C"){
            const bonus = 0.06 * basicSalary;
            const x = totalSalary+bonus;
            setX(x)
            setBonus(bonus)
        }else if (grade === "EXC"){
            const bonus = 0.05 * basicSalary;
            const x = totalSalary+bonus;
            setX(x)
            setBonus(bonus)
        }else{
            alert("Enter basic-salary first and get verified your grade!!!!")
        }  
    }
  return (
    <>
        <form onSubmit={handleSubmit}>
            <label htmlFor="inputSalary">Enter you basic salary : </label>
            <input type="number" name="basicSalary" id="inputSalary"  value={basicSalary} onChange={handleChange}/>
            <button type="submit">Calculate Total Salary</button>
        </form>
        {totalSalary !== 0 && <Report DA = {DA} HRA = {HRA} Special_allowance = {Special_allowance} totalSalary={totalSalary}/> } <br />
        <button onClick={handleCheckGrade}>Check Grade</button> <br />
        {grade && <p>Your Grade is {grade} <br /></p>}
        <button onClick={handleBonus}>Check For Bonus</button><br />
        {bonus !== 0 && <p>Your Bonus is {bonus} and you will get salary of {x}</p>}
    </>
  )
}

export default CalculateSalary