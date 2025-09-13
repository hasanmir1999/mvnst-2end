import SubInfo from "../subInfo/SubInfo";

export default function UserInfoSub({tabStatus}) {
  return (
    <>
      <div
        className={`subscription flex justify-center pb-5 ${
          tabStatus != "subscription" && "hidden"
        }`}
      >
        <SubInfo />
      </div>
    </>
  );
}
