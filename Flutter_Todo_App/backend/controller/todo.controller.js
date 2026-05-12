const ToDoService = require('../services/todo.service');

exports.createToDo = async (req, res, next) => {
    try {
        // Lấy đúng trường description từ Flutter gửi lên
        const { userId, title, description } = req.body; 
        let todoData = await ToDoService.createToDo(userId, title, description);
        res.json({ status: true, success: todoData });
    } catch (error) {
        console.log(error, 'err---->');
        next(error);
    }
}

exports.getToDoList = async (req, res, next) => {
    try {
        // Cách viết an toàn: Ưu tiên lấy từ đường link (query) trước.
        // Dấu ? giúp kiểm tra req.body có tồn tại không rồi mới lấy userId để tránh crash
        const userId = req.query.userId || (req.body?.userId);
        
        console.log("Đang lấy danh sách cho User ID:", userId); 

        let todoData = await ToDoService.getUserToDoList(userId);
        res.json({ status: true, success: todoData });
    } catch (error) {
        console.log(error, 'err---->');
        next(error);
    }
}

exports.deleteToDo = async (req, res, next) => {
    try {
        const { id } = req.body;
        let deletedData = await ToDoService.deleteToDo(id);
        res.json({ status: true, success: deletedData });
    } catch (error) {
        console.log(error, 'err---->');
        next(error);
    }
}