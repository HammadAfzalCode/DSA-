function showInput() {
  const Input = document.getElementById("user_input").value;
  if (Input > 18) alert(` you are eligible to vote`);
  else alert(`Wait for ${18 - Input} years to cast your first vote`);
}
