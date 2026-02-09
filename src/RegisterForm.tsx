import { useState } from "react";
import { db } from "@/firebase"; // 引入 firebase.ts
import { collection, addDoc } from "firebase/firestore";

export function RegistrationForm({ onSuccess }: { onSuccess: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "registrations"), {
        name,
        email,
        createdAt: new Date()
      });

      // 成功逻辑：通知 App.tsx 切换页面
      onSuccess();

      // 清空表单
      setName("");
      setEmail("");
    } catch (error) {
      console.error("保存失败:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4">
      <input
        type="text"
        placeholder="姓名"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <input
        type="email"
        placeholder="邮箱"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <button type="submit" className="bg-blue-500 text-white p-2">
        提交注册
      </button>
    </form>
  );
}
