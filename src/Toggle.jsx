import { useState } from "react"

export default function Toggle(){
  const text = " hello ,i am learning react"
  const [visible, setVisible] = useState(false)

  return(
    <div>
      {visible && <h3>{text}</h3>}
      <button onClick={() => setVisible(!visible)}>Show/Hide</button>
     
    </div>
  )
}