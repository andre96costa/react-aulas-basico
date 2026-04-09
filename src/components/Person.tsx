const getWeekday = (today: Date) => new Intl.DateTimeFormat("pt-BR", { weekday: 'long'}).format(new Date());

const today: Date = new Date();

type Props = {
    name: string,
    avatar?: string,
    roles: string[]
}

export const Person = ({ name, avatar = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbTu4diIJv94P-8WTWuUSn3zhn5oU5flJmQA&s", roles }: Props) => {
    return (
        <div>
            <h1 style={{color: 'red', fontSize: '30px'}}>{name} - {getWeekday(today)}</h1>
            <img src={avatar} alt={name} className="w-40" />

            <ul>
                <li>{roles[0]}</li>
                <li>{roles[1]}</li>
            </ul>
        </div>
    );
}