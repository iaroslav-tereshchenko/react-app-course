const list = [
    {
        task: "leave this fucking country",
        completed: false,
    },
    {
        task: "learn js",
        completed: true,
    },
    {
        task: "brush teeth",
        completed: false,
    },
];

export const List = () => {
    return (
        <div>
            {list.map((item, index) => {
                return (
                    <p key={index} className={item.completed ? "completed" : ""}>
                        {item.task}
                    </p>
                );
            })}
        </div>
    );
};
