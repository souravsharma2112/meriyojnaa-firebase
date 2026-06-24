import confirm from "../../assets/image/confi.gif"
const ConfirmModel = () => {
  return (
    <div className="taskModalContainer">
      <div className="taskModalInput taskModalConfirm  ">
        <div className="taskFormWrapper confirmModel flex flex-col gap-5">
            <div className="confirmImg flex items-center justify-center">
                <img src={confirm} />
            </div>
          <h2 className="text-center">Your Yojnna is Created.</h2>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModel;
