import todoSchema from "../models/todoSchema.js";


export const createTodo = async (req, res) => {
    try {
        const { title,description} = req.body
        const todoData = await todoSchema.create({ title,description,userId: req.userId })

        if (todoData) {
            return res.status(201).json({
                success: true,
                message: "Task Created",
                todoData
            })
        }
    }

    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const getAll = async (req, res) => {
    try {
        const todoData = await todoSchema.find({ userId: req.userId })

        if (todoData) {
            return res.status(200).json({
                success: true,
                message: "task fetched",
                todoData
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


export const updateTodo = async (req, res) => {
    try {
        const todoId = req.params.id;
        const { title } = req.body;
        const todoData = await todoSchema.findOne({ _id: todoId, userId: req.userId });

        if (!todoData) {
            return res.status(404).json({
                status: false,
                message: "Todo Not Found"
            });
        };
        todoData.title = title;
        todoData.description=description
        await todoData.save();
        return res.status(200).json({
            status: true,
            message: "Todo Updated",
            todoData
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        });
    };
};