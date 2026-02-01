import react from "react";
import { AccessAlarm, ThreeDRotation } from '@mui/icons-material';
import DeleteIcon from '@mui/icons-material/Delete';

function Box(props){

   function handleDelete(){
        props.onDelete(props.id)
   }

   
    return <div className="box">
            <h2>{props.title}</h2>
            <p>{props.content}</p>
            <button onClick={handleDelete} className="dltBtn"><DeleteIcon /></button>
        </div>
}
export default Box;