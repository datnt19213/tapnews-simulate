import React from 'react';

interface SocialAuthButtonsProps {
  type: "login" | "signup";
}

export const SocialAuthButtons: React.FC<SocialAuthButtonsProps> = ({
  type,
}) => {
  const handleSocialAuth = (provider: string) => {
    console.log(`${type} with ${provider}`);
    // Implement social auth logic here
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      <button
        onClick={() => handleSocialAuth("facebook")}
        className="inline-flex cursor-pointer flex-row items-center border transition duration-200 ease-in-out justify-center font-bold h-12 px-6 rounded-[14px] bg-white text-black"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="88.428 12.828 107.543 207.085"
          id="facebook"
          className="w-8 h-8 text-base !mr-4 text-left !-ml-2"
        >
          <path
            fill="#3c5a9a"
            d="M158.232 219.912v-94.461h31.707l4.747-36.813h-36.454V65.134c0-10.658 2.96-17.922 18.245-17.922l19.494-.009V14.278c-3.373-.447-14.944-1.449-28.406-1.449-28.106 0-47.348 17.155-47.348 48.661v27.149H88.428v36.813h31.788v94.461l38.016-.001z"
          />
        </svg>
        Facebook
      </button>

      <button
        onClick={() => handleSocialAuth("google")}
        className="inline-flex cursor-pointer flex-row items-center border transition duration-200 ease-in-out justify-center font-bold h-12 px-6 rounded-[14px] bg-white text-black"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
          id="google"
          className="w-8 h-8 text-base !mr-4 text-left !-ml-2"
        >
          <path
            fill="#fbbb00"
            d="M113.47 309.408 95.648 375.94l-65.139 1.378C11.042 341.211 0 299.9 0 256c0-42.451 10.324-82.483 28.624-117.732h.014L86.63 148.9l25.404 57.644c-5.317 15.501-8.215 32.141-8.215 49.456.002 18.792 3.406 36.797 9.651 53.408z"
          />
          <path
            fill="#518ef8"
            d="M507.527 208.176C510.467 223.662 512 239.655 512 256c0 18.328-1.927 36.206-5.598 53.451-12.462 58.683-45.025 109.925-90.134 146.187l-.014-.014-73.044-3.727-10.338-64.535c29.932-17.554 53.324-45.025 65.646-77.911h-136.89V208.176h245.899z"
          />
          <path
            fill="#28b446"
            d="m416.253 455.624.014.014C372.396 490.901 316.666 512 256 512c-97.491 0-182.252-54.491-225.491-134.681l82.961-67.91c21.619 57.698 77.278 98.771 142.53 98.771 28.047 0 54.323-7.582 76.87-20.818l83.383 68.262z"
          />
          <path
            fill="#f14336"
            d="m419.404 58.936-82.933 67.896C313.136 112.246 285.552 103.82 256 103.82c-66.729 0-123.429 42.957-143.965 102.724l-83.397-68.276h-.014C71.23 56.123 157.06 0 256 0c62.115 0 119.068 22.126 163.404 58.936z"
          />
        </svg>
        Google
      </button>

      <button
        onClick={() => handleSocialAuth("github")}
        className="inline-flex cursor-pointer flex-row items-center border transition duration-200 ease-in-out justify-center font-bold h-12 px-6 rounded-[14px] bg-white text-black"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-8 h-8 text-base !mr-4 text-left !-ml-2"
          fill="none"
          viewBox="0 0 48 48"
          id="github"
        >
          <rect width="48" height="48" fill="#000" rx="24" />
          <path
            fill="#fff"
            fillRule="evenodd"
            d="M31.4225 46.8287C29.0849 47.589 26.5901 48 24 48C21.4081 48 18.9118 47.5884 16.5728 46.8272C17.6533 46.9567 18.0525 46.2532 18.0525 45.6458C18.0525 45.3814 18.048 44.915 18.0419 44.2911C18.035 43.5692 18.0259 42.6364 18.0195 41.5615C11.343 43.0129 9.9345 38.3418 9.9345 38.3418C8.844 35.568 7.2705 34.8294 7.2705 34.8294C5.091 33.3388 7.4355 33.369 7.4355 33.369C9.843 33.5387 11.1105 35.8442 11.1105 35.8442C13.2525 39.5144 16.728 38.4547 18.096 37.8391C18.3135 36.2871 18.9345 35.2286 19.62 34.6283C14.2905 34.022 8.688 31.9625 8.688 22.7597C8.688 20.1373 9.6225 17.994 11.1585 16.3142C10.911 15.7065 10.0875 13.2657 11.3925 9.95888C11.3925 9.95888 13.4085 9.31336 17.9925 12.4206C19.908 11.8876 21.96 11.6222 24.0015 11.6114C26.04 11.6218 28.0935 11.8876 30.0105 12.4206C34.5915 9.31336 36.603 9.95888 36.603 9.95888C37.9125 13.2657 37.089 15.7065 36.8415 16.3142C38.3805 17.994 39.309 20.1373 39.309 22.7597C39.309 31.9849 33.6975 34.0161 28.3515 34.6104C29.2125 35.3519 29.9805 36.8168 29.9805 39.058C29.9805 41.2049 29.9671 43.0739 29.9582 44.3125C29.9538 44.9261 29.9505 45.385 29.9505 45.6462C29.9505 46.2564 30.3401 46.9613 31.4225 46.8287Z"
            clipRule="evenodd"
          />
        </svg>
        GitHub
      </button>

      <button
        onClick={() => handleSocialAuth("apple")}
        className="inline-flex cursor-pointer flex-row items-center border transition duration-200 ease-in-out justify-center font-bold h-12 px-6 rounded-[14px] bg-white text-black"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          id="apple"
          className="w-8 h-8 text-base !mr-4 text-left !-ml-2"
        >
          <path d="M14.94,5.19A4.38,4.38,0,0,0,16,2,4.44,4.44,0,0,0,13,3.52,4.17,4.17,0,0,0,12,6.61,3.69,3.69,0,0,0,14.94,5.19Zm2.52,7.44a4.51,4.51,0,0,1,2.16-3.81,4.66,4.66,0,0,0-3.66-2c-1.56-.16-3,.91-3.83.91s-2-.89-3.3-.87A4.92,4.92,0,0,0,4.69,9.39C2.93,12.45,4.24,17,6,19.47,6.8,20.68,7.8,22.05,9.12,22s1.75-.82,3.28-.82,2,.82,3.3.79,2.22-1.24,3.06-2.45a11,11,0,0,0,1.38-2.85A4.41,4.41,0,0,1,17.46,12.63Z" />
        </svg>
        Apple
      </button>
    </div>
  );
};
