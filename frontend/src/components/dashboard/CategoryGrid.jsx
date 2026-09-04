import {
  GraduationCap,
  HeartPulse,
  Tractor,
  Briefcase,
  Home,
  Baby,
  Landmark,
  HandCoins,
} from "lucide-react";

const categories = [
  {
    title: "Education",
    icon: GraduationCap,
  },
  {
    title: "Health",
    icon: HeartPulse,
  },
  {
    title: "Agriculture",
    icon: Tractor,
  },
  {
    title: "Employment",
    icon: Briefcase,
  },
  {
    title: "Housing",
    icon: Home,
  },
  {
    title: "Women",
    icon: Baby,
  },
  {
    title: "Business",
    icon: Landmark,
  },
  {
    title: "Pension",
    icon: HandCoins,
  },
];

function CategoryGrid() {
  return (
    <div className="mt-10">

      <h2 className="text-2xl font-bold mb-6">
        Browse Categories
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

        {categories.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 text-center shadow hover:shadow-xl hover:-translate-y-1 transition cursor-pointer"
            >

              <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">

                <Icon
                  className="text-red-700"
                  size={34}
                />

              </div>

              <h3 className="mt-5 font-semibold">
                {item.title}
              </h3>

            </div>

          );

        })}

      </div>

    </div>
  );
}

export default CategoryGrid;