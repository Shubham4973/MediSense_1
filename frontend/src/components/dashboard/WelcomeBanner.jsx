import React, { useEffect, useState } from "react";
import axios from "../../api/axios";
import toast from "react-hot-toast";
import { TriangleAlert } from "lucide-react";

const WelcomeBanner = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("/profile");
        setUser(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch user data");
      }
    };

    fetchUser();
  }, []);

  return (
    <div
      className="relative overflow-hidden
      rounded-[32px]
      bg-white border border-gray-200
      shadow-sm"
    >
      <div
  className="grid lg:grid-cols-[60%_40%]
  items-center gap-6
  px-8 lg:px-12 py-10"
>

        {/* LEFT SIDE */}
        <div>

          {/* TOP LABEL */}
          <div
            className="inline-flex items-center
            px-4 py-2 rounded-full
            bg-blue-50 text-blue-700
            border border-blue-100
            text-sm font-medium"
          >
            MediSense Platform
          </div>

          {/* TITLE */}
          <h1
            className="mt-6 text-3xl lg:text-[38px]
            font-bold tracking-tight
            text-gray-900 leading-tight"
          >
            Welcome{"  "}
            <span className="text-blue-600">
              {user ? user.name : "User"}
            </span>
          </h1>

          {/* SUBTITLE */}
          <p
            className="mt-5 text-gray-600
            text-lg leading-relaxed
            max-w-xl"
          >
            Access AI-powered health screening,
            medical reports, and intelligent
            healthcare insights in one place.
          </p>

          {/* DISCLAIMER */}
          <div
            className="mt-8 flex items-start gap-4
            rounded-2xl border border-amber-200
            bg-amber-50 px-5 py-4"
          >
            <div
              className="min-w-[44px] min-h-[44px]
              rounded-xl bg-amber-100
              flex items-center justify-center"
            >
              <TriangleAlert
                size={20}
                className="text-amber-700"
              />
            </div>

            <p
              className="text-[15px]
              leading-relaxed text-amber-900"
            >
              This platform provides educational screening
              support only and should not replace
              professional medical consultation,
              diagnosis, or treatment.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div
          className="relative hidden lg:flex
          items-center justify-center"
        >

          {/* MAIN BG CIRCLE */}
          <div
            className="absolute w-[300px] h-[300px]
            rounded-full bg-gradient-to-br
            from-blue-100 to-cyan-50"
          />

          {/* SOFT OUTER RING */}
          <div
            className="absolute w-[360px] h-[360px]
            rounded-full border-[14px]
            border-blue-50"
          />

          {/* DOT PATTERN */}
          <div
            className="absolute top-10 left-0
            grid grid-cols-5 gap-2 opacity-30"
          >
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-blue-300"
              />
            ))}
          </div>

          {/* SMALL PLUS */}
          <div
            className="absolute bottom-12 right-4
            text-blue-200 text-5xl font-light"
          >
            +
          </div>

          {/* IMAGE */}
          <img
            src="/doc.png"
            alt="Doctor"
            className="relative z-10
            h-[360px] object-contain
            drop-shadow-[0_20px_35px_rgba(59,130,246,0.12)]"
          />
        </div>
      </div>
    </div>
  );
};

export default WelcomeBanner;