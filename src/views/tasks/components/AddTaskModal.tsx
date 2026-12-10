import { Modal, Form, Input, Select, DatePicker } from "antd";
import dayjs from "dayjs";
import { LuSquareCheck } from "react-icons/lu";
import { COURSES, PRIORITY } from "../utils";
import type { TaskFormData, TaskPriority, TaskStatus } from "../types";

interface AddTaskModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: TaskFormData) => void;
}

const label = (text: string) => <span className="text-xs font-medium text-text-secondary">{text}</span>;

const AddTaskModal = ({ open, onClose, onSubmit }: AddTaskModalProps) => {
  const [form] = Form.useForm();

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      onSubmit({ ...values, description: values.description ?? "", dueDate: values.dueDate.format("YYYY-MM-DD") });
      form.resetFields();
      onClose();
    });
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title={
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-light text-primary">
            <LuSquareCheck />
          </span>
          <span>
            <span className="block text-base font-semibold">New task</span>
            <span className="block text-xs font-normal text-text-muted">Tip: press C anywhere on this page to open this.</span>
          </span>
        </div>
      }
      open={open}
      onOk={handleSubmit}
      onCancel={handleCancel}
      okText="Create task"
      cancelText="Cancel"
      width={520}
      centered
      destroyOnHidden
    >
      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        initialValues={{ status: "todo" as TaskStatus, priority: "medium" as TaskPriority, dueDate: dayjs().add(2, "day") }}
        className="mt-5"
      >
        <Form.Item name="name" label={label("Task")} rules={[{ required: true, message: "Give the task a name." }]}>
          <Input placeholder="e.g. Finish the chapter 4 quiz" autoFocus />
        </Form.Item>

        <Form.Item name="description" label={label("Notes")}>
          <Input.TextArea placeholder="Anything to remember" rows={2} />
        </Form.Item>

        <Form.Item name="course" label={label("Course")}>
          <Select allowClear placeholder="Link to a course (optional)" options={COURSES.map((c) => ({ value: c, label: c }))} />
        </Form.Item>

        <div className="grid grid-cols-3 gap-3">
          <Form.Item name="status" label={label("Status")}>
            <Select
              options={[
                { value: "todo", label: "To do" },
                { value: "in_progress", label: "In progress" },
                { value: "done", label: "Done" },
              ]}
            />
          </Form.Item>
          <Form.Item name="priority" label={label("Priority")}>
            <Select
              options={(["high", "medium", "low"] as TaskPriority[]).map((p) => ({
                value: p,
                label: (
                  <span className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${PRIORITY[p].bar}`} /> {PRIORITY[p].label}
                  </span>
                ),
              }))}
            />
          </Form.Item>
          <Form.Item name="dueDate" label={label("Due")} rules={[{ required: true, message: "Pick a date." }]}>
            <DatePicker
              className="w-full"
              format="MMM D"
              allowClear={false}
              disabledDate={(current) => current && current < dayjs().startOf("day")}
            />
          </Form.Item>
        </div>
      </Form>
    </Modal>
  );
};

export default AddTaskModal;
