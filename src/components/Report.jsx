import React from 'react'

function Report({DA,HRA,Special_allowance,totalSalary}) {
  return (
    <>
        DA : {DA} <br />
        HRA : {HRA} <br />
        Special_allowance : {Special_allowance} <br />
        Total Salary : {totalSalary}
    </>
  )
}

export default Report