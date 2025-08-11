const useCurrency = () => {
  const setCurrency = (amount)=>{
    if(amount === undefined || amount === null){
      console.error("Amount is undefined or null")
      return `Invalid Amount ${amount}`
    }
    if(typeof amount === "string" && amount.includes(",")){
      amount = Number(amount.replace(",", "."))
    }
    if(isNaN(amount)){
      console.log(`${amount} is not a valid number`)
      return `${amount} Invalid Number`
    }
    if(String(amount).includes(",")){
      amount = Number(amount.replace(",", "."))
    }
    const numberOfDecimals = 2
    const formattedValue = amount.toLocaleString("pt-br", {
      style:"currency",
      currency:"AOA",
      minimumFractionDigits: numberOfDecimals,
      maximumFractionDigits: numberOfDecimals
    })
    return formattedValue
  }
  return { setCurrency }
}


export default useCurrency;