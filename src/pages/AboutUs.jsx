import { useSelector } from "react-redux";


const AboutUs = () => {
    const count = useSelector(state=> state.counterSlice.count)
    console.log(count)
    return(
      <div>
        <h1>Homepage is here {count}</h1>
      </div>
    )
}

export default AboutUs;