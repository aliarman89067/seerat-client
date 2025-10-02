interface Props {
  imgHref: string;
  title: string;
  desc: string;
}
export const Card = ({ imgHref, title, desc }: Props) => {
  return (
    <div className="flex flex-col gap-5 w-full">
      <img
        src={imgHref}
        alt="Image"
        className="w-full h-[350px] rounded-b-2xl object-cover"
      />
      <div className="flex flex-col gap-1">
        <h1 className="text-black font-medium text-xl">{title}</h1>
        <span className="text-gray-700 text-base">{desc}</span>
      </div>
    </div>
  );
};
