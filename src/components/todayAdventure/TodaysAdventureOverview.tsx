import "./TodaysAdventureOverview.css"

type TodaysAdventureOverviewProps = {
   pageName: string
   description: string


}


function TodaysAdventureOverview(props: TodaysAdventureOverviewProps){



return (
<>

 <div className="TodaysAdventureOverview">

 <div className="pageName">
          <p>{props.pageName}</p>
        </div>

        <div className="UnderLineBar">  <p> </p>         </div> 

<div className="description">
          <p>{props.description}</p>
        </div>


</div>
</>

)



}


export default TodaysAdventureOverview