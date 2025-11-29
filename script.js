const inputfi_1 = document.getElementById('celsius-input')
const inputfi_2 = document.getElementById('fahrenheit-input')
//for apply the button write both logic in inside the button function through if ,else if

inputfi_1.addEventListener('input',()=>{
  const field_value = parseFloat(inputfi_1.value)
  if(isNaN(inputfi_1.value)){
    inputfi_2.value = ''
    return;
  }
  const fahrenheit = (field_value*9/5)+32
  inputfi_2.value = fahrenheit
})


inputfi_2.addEventListener('input',()=>{
  const field_value2= parseFloat(inputfi_2.value)
  if(isNaN(inputfi_2.value)){
    inputfi_1.value = ''
    return;
  }
  const degree_celcius = (field_value2-32)*5/9
  inputfi_1.value = degree_celcius
})
