import { Flip, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const ToastNotification = () => {
  return (<ToastContainer position= "top-right" autoClose={1000} hideProgressBar={true} theme="light" transition={Flip}/>)
};

export default ToastNotification;
