import { useState } from "react";
import { RegistrationForm } from "./components/RegistrationForm";
import { CompetitionInfo } from "./components/CompetitionInfo";


function SuccessPage() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold text-green-600 mb-4">提交成功！</h1>
      <p className="text-gray-700">感谢你的注册，我们已收到你的信息。</p>
    </div>
  );
}

export default function App() {
  const [success, setSuccess] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">

        {/* 比赛资料 */}
        <CompetitionInfo />

        {/* 报名表单或成功页面 */}
        {!success ? (
          <RegistrationForm onSuccess={() => setSuccess(true)} />
        ) : (
          <SuccessPage />
        )}
      </div>
    </div>
  );
}
