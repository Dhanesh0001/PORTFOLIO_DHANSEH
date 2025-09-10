import Image from "next/image";

export default function Profile() {
  return (
    <div className="flex flex-col items-center text-center p-6">
      {/* Profile Image */}
      <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg mb-4 border-4 border-blue-500">
        <Image
          src="/profile.jpg"   // Path in public folder
          alt="Mendala Dhanesh"
          width={160}
          height={160}
          className="object-cover"
        />
      </div>

      {/* Profile Details */}
      <h1 className="text-2xl font-bold">Mendala Dhanesh</h1>
      <p className="text-gray-600">Web Developer | Cloud Enthusiast</p>
    </div>
  );
}
