import RightCard from "./RightCard"
import 'remixicon/fonts/remixicon.css'

function RightContent(props) {
  return (
      <div id="right" className="h-full rounded-4xl flex flex-nowrap gap-10 overflow-x-auto p-6 w-2/3">
        {props.users.map(function(ele, idx){

            return <RightCard 
            key={idx} color={ele.color} id={idx} img={ele.img} tag={ele.tag}/>
        })}
      </div>
  )
}

export default RightContent

