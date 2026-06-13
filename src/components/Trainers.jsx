
import {trainerData} from "../Data/Data";
import "./style/Trainers.css";
const Trainers = () => {
  return (
 <section className="trainers" id="trainers">
      <h2 className="trainers-title"> Meet Our Trainers</h2>
      <div className="trainers-grid">
        {trainerData.map((trainer)=>(
<div className="card1" key={trainer.id}>
  <img src={trainer.img} alt=""/>
  <h3>{trainer.name}</h3>
  <p>{trainer.role}</p>
        </div>
        ))} 
      </div>
    </section>
  )
};

export default Trainers;