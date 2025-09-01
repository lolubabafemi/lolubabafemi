
interface titleProps {
  title: string,
  description?: string
}


export const TitleCard = ({title, description}: titleProps) => {

  return (


    <div>
      <h1 className="text-3xl lg:text-5xl text-primary font-bold text-center mb-4">{title}</h1>
      <p className="text-primary mb-8 text-center text-xl">
       {description}
      </p>
    </div>
  );
}
