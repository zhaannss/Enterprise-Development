const assetPathPrefix = "./assets";
const imgThymeSprig = `${assetPathPrefix}/468300317a2b89a9.svg`;
const imgThymeSprig1 = `${assetPathPrefix}/3f08a3085934ffe1.svg`;
const imgPhotographyHero = `${assetPathPrefix}/e00a24a9f00867db.png`;
const imgPhotographyToast = `${assetPathPrefix}/f1f6e27245332aa8.png`;
const imgPhotographyOrzo = `${assetPathPrefix}/d05c168642ce9683.png`;
const imgPhotographyCake = `${assetPathPrefix}/b031b61cbfb98318.png`;
const imgPhotographyPeach = `${assetPathPrefix}/4c16dc89e696cedb.png`;
const imgPhotographyDrink = `${assetPathPrefix}/a9755f396410e7f8.png`;
const imgPhotographyPasta = `${assetPathPrefix}/24783f7d8216e153.png`;
const imgMagnifier = `${assetPathPrefix}/fd0f1c1f3fa196c7.svg`;
const imgClock = `${assetPathPrefix}/d3ab522d60d14bc8.svg`;
const imgSaveRecipe = `${assetPathPrefix}/e6816669eef214b5.svg`;

function FooterBrand({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[#3d3027] content-stretch flex gap-[8px] items-center relative rounded-[10px]"} data-node-id="4:326" data-name="Footer / Brand">
      <div className="relative shrink-0 size-[24px]" data-node-id="4:327" data-name="Thyme sprig">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgThymeSprig} />
      </div>
      <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#fffcf7] text-[20px] whitespace-nowrap" data-node-id="4:330">{`Hearth & Thyme`}</p>
    </div>
  );
}

type ButtonPrimaryProps = {
  className?: string;
  label?: string;
};

function ButtonPrimary({ className, label = "Button" }: ButtonPrimaryProps) {
  return (
    <div className={className || "bg-[#704a34] content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px]"} data-node-id="4:299" data-name="Button / primary">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#fffcf7] text-[13px] whitespace-nowrap" data-node-id="4:300">
        {label}
      </p>
    </div>
  );
}

type ButtonOutlineProps = {
  className?: string;
  label?: string;
};

function ButtonOutline({ className, label = "Button" }: ButtonOutlineProps) {
  return (
    <div className={className || "bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px]"} data-node-id="4:303" data-name="Button / outline">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[13px] whitespace-nowrap" data-node-id="4:304">
        {label}
      </p>
    </div>
  );
}

function NavigationBrand({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex items-center relative rounded-[10px]"} data-node-id="4:320" data-name="Navigation / Brand">
      <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="4:321" data-name="Brand">
        <div className="relative shrink-0 size-[28px]" data-node-id="4:322" data-name="Thyme sprig">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgThymeSprig1} />
        </div>
        <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[22px] whitespace-nowrap" data-node-id="4:325">{`Hearth & Thyme`}</p>
      </div>
    </div>
  );
}

export default function Home1440() {
  return (
    <div className="bg-[#f8f3eb] content-stretch flex flex-col items-start relative size-full" data-node-id="5:1855" data-name="Home / 1440">
      <div className="bg-[#fffcf7] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:1856" data-name="Header">
        <div className="border-[#e5d8c8] border-b border-solid content-stretch flex flex-col items-start overflow-clip px-[96px] py-[17px] relative shrink-0 w-full" data-node-id="5:1857" data-name="Site navigation">
          <div className="content-stretch cursor-pointer flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:1858" data-name="Navigation bar">
            <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:1859" data-name="→Home">
              <NavigationBrand className="content-stretch flex items-center relative rounded-[10px] shrink-0" />
            </button>
            <div className="content-stretch flex gap-[31px] items-center overflow-clip relative shrink-0" data-node-id="5:1861" data-name="Primary links">
              <button className="border-[#c58b5b] border-b-2 border-solid content-stretch flex items-center overflow-clip pb-[4px] relative shrink-0" data-node-id="5:1862" data-name="→Home">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[13px] text-left whitespace-nowrap" data-node-id="5:1863">
                  Home
                </p>
              </button>
              <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:1864" data-name="→Explore">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:1865">
                  Explore
                </p>
              </a>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:1866" data-name="→Saved">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:1867">
                  Saved
                </p>
              </button>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:1868" data-name="→Create">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:1869">
                  Create
                </p>
              </button>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:1870" data-name="→Profile">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:1871">
                  Profile
                </p>
              </button>
            </div>
            <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0" data-node-id="5:1872" data-name="Account controls">
              <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:1873" data-name="→Login">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:1874">
                  Log in
                </p>
              </a>
              <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:1875" data-name="→Register">
                <ButtonPrimary className="bg-[#704a34] content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Register" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[44px] items-start min-h-[704px] pb-[60px] pt-[34px] px-[96px] relative shrink-0 w-full" data-node-id="5:1877" data-name="Main">
        <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip relative rounded-[22px] shrink-0 w-full" data-node-id="5:1878" data-name="Editorial hero">
          <div className="content-stretch flex flex-col gap-[19px] items-start overflow-clip p-[40px] relative shrink-0 w-[540px]" data-node-id="5:1879" data-name="Hero copy">
            <div className="[word-break:break-word] content-stretch flex font-['Inter:Semi_Bold'] font-semibold gap-[7px] items-center leading-[1.5] not-italic overflow-clip relative shrink-0 text-[#704a34] whitespace-nowrap" data-node-id="5:1880" data-name="Editorial eyebrow">
              <p className="relative shrink-0 text-[12px]" data-node-id="5:1881">
                ✦
              </p>
              <p className="relative shrink-0 text-[11px] tracking-[1.76px]" data-node-id="5:1882">
                THE COMMUNITY COOKBOOK
              </p>
            </div>
            <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] min-w-full relative shrink-0 text-[#3d3027] text-[58px] w-[min-content]" data-node-id="5:1883">
              Discover Your Next Favorite Recipe
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#6d584b] text-[16px] w-[min-content]" data-node-id="5:1884">
              Find something worth cooking tonight. Discover seasonal favorites, save what you love, and share the dishes that feel like home.
            </p>
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex gap-[8px] items-center overflow-clip p-[9px] relative rounded-[12px] shrink-0 w-full" data-node-id="5:1885" data-name="Recipe search">
              <div className="relative shrink-0 size-[18px]" data-node-id="5:1886" data-name="Magnifier">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMagnifier} />
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="5:1889" data-name="→@Search">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] not-italic relative shrink-0 text-[#6d584b] text-[14px] w-full" data-node-id="5:1890">
                  Search for recipes, ingredients...
                </p>
              </div>
              <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:1891" data-name="→@Search">
                <ButtonPrimary className="bg-[#704a34] content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Search" />
              </div>
            </div>
            <a className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:1893" data-name="→Explore">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[13px] text-left whitespace-pre" data-node-id="5:1894">{`Explore Recipes  →`}</p>
            </a>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="5:1895" data-name="Featured recipe photograph">
            <div className="h-[516px] relative shrink-0 w-full" data-node-id="5:1896" data-name="Photography / hero">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotographyHero} />
            </div>
            <button className="absolute bg-[#fffcf7] content-stretch cursor-pointer flex items-center left-[15px] overflow-clip p-[10px] rounded-[9px] top-[469px]" data-node-id="5:1897" data-name="→@Open hero">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] text-left whitespace-pre" data-node-id="5:1898">{`TODAY’S PICK  /  LEMON & THYME SALMON`}</p>
            </button>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[17px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:1899" data-name="Browse by category">
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="5:1900" data-name="Section heading">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px pb-[3px] relative" data-node-id="5:1901" data-name="Heading">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[11px] tracking-[1.43px] w-full" data-node-id="5:1902">
                FIND YOUR INSPIRATION
              </p>
              <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.09] relative shrink-0 text-[#3d3027] text-[34px] w-full" data-node-id="5:1903">
                Browse by category
              </p>
            </div>
          </div>
          <div className="content-start cursor-pointer flex flex-wrap gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:1904" data-name="Category cards">
            <a className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[7px] items-start overflow-clip p-[7px] relative rounded-[11px] shrink-0 w-[198px]" data-node-id="5:1905" data-name="→@Category Breakfast">
              <div className="h-[75px] relative rounded-[7px] shrink-0 w-full" data-node-id="5:1906" data-name="Photography / toast">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[7px] size-full" src={imgPhotographyToast} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[13px] text-left w-full" data-node-id="5:1907">
                Breakfast
              </p>
            </a>
            <a className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[7px] items-start overflow-clip p-[7px] relative rounded-[11px] shrink-0 w-[198px]" data-node-id="5:1908" data-name="→@Category Lunch">
              <div className="h-[75px] relative rounded-[7px] shrink-0 w-full" data-node-id="5:1909" data-name="Photography / orzo">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[7px] size-full" src={imgPhotographyOrzo} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[13px] text-left w-full" data-node-id="5:1910">
                Lunch
              </p>
            </a>
            <a className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[7px] items-start overflow-clip p-[7px] relative rounded-[11px] shrink-0 w-[198px]" data-node-id="5:1911" data-name="→@Category Dinner">
              <div className="h-[75px] relative rounded-[7px] shrink-0 w-full" data-node-id="5:1912" data-name="Photography / hero">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[7px] size-full" src={imgPhotographyHero} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[13px] text-left w-full" data-node-id="5:1913">
                Dinner
              </p>
            </a>
            <a className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[7px] items-start overflow-clip p-[7px] relative rounded-[11px] shrink-0 w-[198px]" data-node-id="5:1914" data-name="→@Category Desserts">
              <div className="h-[75px] relative rounded-[7px] shrink-0 w-full" data-node-id="5:1915" data-name="Photography / cake">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[7px] size-full" src={imgPhotographyCake} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[13px] text-left w-full" data-node-id="5:1916">
                Desserts
              </p>
            </a>
            <a className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[7px] items-start overflow-clip p-[7px] relative rounded-[11px] shrink-0 w-[198px]" data-node-id="5:1917" data-name="→@Category Salads">
              <div className="h-[75px] relative rounded-[7px] shrink-0 w-full" data-node-id="5:1918" data-name="Photography / peach">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[7px] size-full" src={imgPhotographyPeach} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[13px] text-left w-full" data-node-id="5:1919">
                Salads
              </p>
            </a>
            <a className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[7px] items-start overflow-clip p-[7px] relative rounded-[11px] shrink-0 w-[198px]" data-node-id="5:1920" data-name="→@Category Drinks">
              <div className="h-[75px] relative rounded-[7px] shrink-0 w-full" data-node-id="5:1921" data-name="Photography / drink">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[7px] size-full" src={imgPhotographyDrink} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[13px] text-left w-full" data-node-id="5:1922">
                Drinks
              </p>
            </a>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[17px] items-start relative shrink-0 w-full" data-node-id="5:1923" data-name="Popular recipes">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:1924" data-name="Section heading">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px pb-[3px] relative" data-node-id="5:1925" data-name="Heading">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[11px] tracking-[1.43px] w-full" data-node-id="5:1926">
                THE COMMUNITY LOVES
              </p>
              <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.09] relative shrink-0 text-[#3d3027] text-[34px] w-full" data-node-id="5:1927">
                Popular recipes
              </p>
            </div>
            <a className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:1928" data-name="→Explore">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[13px] text-left whitespace-nowrap" data-node-id="5:1929">
                View all recipes ↗
              </p>
            </a>
          </div>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] not-italic relative shrink-0 text-[#6d584b] text-[14px] w-full" data-node-id="5:1930">
            The dishes our home cooks come back to again and again.
          </p>
          <div className="content-start flex flex-wrap gap-[18px] items-start relative shrink-0 w-full" data-node-id="5:1931" data-name="Recipe grid">
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[14px] shadow-[0px_3px_8px_0px_#3824170d] shrink-0 w-[404px]" data-node-id="5:1932" data-name="Wild Mushroom Tagliatelle">
              <a className="content-stretch cursor-pointer flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:1933" data-name="→@Open pasta">
                <div className="h-[207px] relative shrink-0 w-full" data-node-id="5:1934" data-name="Photography / pasta">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotographyPasta} />
                </div>
              </a>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[14px] relative shrink-0 w-full" data-node-id="5:1935" data-name="Recipe card content">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:1936" data-name="Category and time">
                  <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:1937" data-name="Dinner">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:1938">
                      Dinner
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="5:1939" data-name="Time">
                    <div className="relative shrink-0 size-[13px]" data-node-id="5:1940" data-name="Clock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#6d584b] text-[11px] whitespace-nowrap" data-node-id="5:1943">
                      30 min
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] min-h-[52px] relative shrink-0 text-[#3d3027] text-[23px] w-full" data-node-id="5:1944">
                  Wild Mushroom Tagliatelle
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] min-h-[40px] not-italic relative shrink-0 text-[#6d584b] text-[13px] w-full" data-node-id="5:1945">
                  Silky ribbons of pasta with browned mushrooms, thyme and parmesan.
                </p>
                <div className="content-stretch cursor-pointer flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:1946" data-name="Recipe actions">
                  <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:1947" data-name="→@Open pasta">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="View recipe ↗" />
                  </a>
                  <button className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[10px] relative rounded-[8px] shrink-0" data-node-id="5:1949" data-name="→@Save pasta">
                    <div className="relative shrink-0 size-[18px]" data-node-id="5:1950" data-name="Save recipe">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSaveRecipe} />
                    </div>
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[14px] shadow-[0px_3px_8px_0px_#3824170d] shrink-0 w-[404px]" data-node-id="5:1952" data-name="Grilled Peach Panzanella">
              <a className="content-stretch cursor-pointer flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:1953" data-name="→@Open peach">
                <div className="h-[207px] relative shrink-0 w-full" data-node-id="5:1954" data-name="Photography / peach">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotographyPeach} />
                </div>
              </a>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[14px] relative shrink-0 w-full" data-node-id="5:1955" data-name="Recipe card content">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:1956" data-name="Category and time">
                  <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:1957" data-name="Salads">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:1958">
                      Salads
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="5:1959" data-name="Time">
                    <div className="relative shrink-0 size-[13px]" data-node-id="5:1960" data-name="Clock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#6d584b] text-[11px] whitespace-nowrap" data-node-id="5:1963">
                      25 min
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] min-h-[52px] relative shrink-0 text-[#3d3027] text-[23px] w-full" data-node-id="5:1964">
                  Grilled Peach Panzanella
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] min-h-[40px] not-italic relative shrink-0 text-[#6d584b] text-[13px] w-full" data-node-id="5:1965">
                  Juicy peaches, torn bread and basil tossed with creamy burrata.
                </p>
                <div className="content-stretch cursor-pointer flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:1966" data-name="Recipe actions">
                  <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:1967" data-name="→@Open peach">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="View recipe ↗" />
                  </a>
                  <button className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[10px] relative rounded-[8px] shrink-0" data-node-id="5:1969" data-name="→@Save peach">
                    <div className="relative shrink-0 size-[18px]" data-node-id="5:1970" data-name="Save recipe">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSaveRecipe} />
                    </div>
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[14px] shadow-[0px_3px_8px_0px_#3824170d] shrink-0 w-[404px]" data-node-id="5:1972" data-name="Brown Butter Pear Loaf">
              <a className="content-stretch cursor-pointer flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:1973" data-name="→@Open cake">
                <div className="h-[207px] relative shrink-0 w-full" data-node-id="5:1974" data-name="Photography / cake">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotographyCake} />
                </div>
              </a>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[14px] relative shrink-0 w-full" data-node-id="5:1975" data-name="Recipe card content">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:1976" data-name="Category and time">
                  <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:1977" data-name="Desserts">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:1978">
                      Desserts
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="5:1979" data-name="Time">
                    <div className="relative shrink-0 size-[13px]" data-node-id="5:1980" data-name="Clock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#6d584b] text-[11px] whitespace-nowrap" data-node-id="5:1983">
                      65 min
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] min-h-[52px] relative shrink-0 text-[#3d3027] text-[23px] w-full" data-node-id="5:1984">
                  Brown Butter Pear Loaf
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] min-h-[40px] not-italic relative shrink-0 text-[#6d584b] text-[13px] w-full" data-node-id="5:1985">
                  A tender, nutty loaf with ripe pears and a crisp golden edge.
                </p>
                <div className="content-stretch cursor-pointer flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:1986" data-name="Recipe actions">
                  <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:1987" data-name="→@Open cake">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="View recipe ↗" />
                  </a>
                  <button className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[10px] relative rounded-[8px] shrink-0" data-node-id="5:1989" data-name="→@Save cake">
                    <div className="relative shrink-0 size-[18px]" data-node-id="5:1990" data-name="Save recipe">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSaveRecipe} />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[17px] items-start relative shrink-0 w-full" data-node-id="5:1992" data-name="Latest recipes">
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="5:1993" data-name="Section heading">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px pb-[3px] relative" data-node-id="5:1994" data-name="Heading">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[11px] tracking-[1.43px] w-full" data-node-id="5:1995">
                FRESH FROM THE KITCHEN
              </p>
              <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.09] relative shrink-0 text-[#3d3027] text-[34px] w-full" data-node-id="5:1996">
                Latest recipes
              </p>
            </div>
          </div>
          <div className="content-start flex flex-wrap gap-[18px] items-start relative shrink-0 w-full" data-node-id="5:1997" data-name="Recipe grid">
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[14px] shadow-[0px_3px_8px_0px_#3824170d] shrink-0 w-[615px]" data-node-id="5:1998" data-name="Lemon & Thyme Roasted Salmon">
              <button className="content-stretch cursor-pointer flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:1999" data-name="→@Open hero">
                <div className="h-[184px] relative shrink-0 w-full" data-node-id="5:2000" data-name="Photography / hero">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotographyHero} />
                </div>
              </button>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[14px] relative shrink-0 w-full" data-node-id="5:2001" data-name="Recipe card content">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2002" data-name="Category and time">
                  <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:2003" data-name="Dinner">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:2004">
                      Dinner
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="5:2005" data-name="Time">
                    <div className="relative shrink-0 size-[13px]" data-node-id="5:2006" data-name="Clock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#6d584b] text-[11px] whitespace-nowrap" data-node-id="5:2009">
                      35 min
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] min-h-[52px] relative shrink-0 text-[#3d3027] text-[23px] w-full" data-node-id="5:2010">{`Lemon & Thyme Roasted Salmon`}</p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] min-h-[40px] not-italic relative shrink-0 text-[#6d584b] text-[13px] w-full" data-node-id="5:2011">
                  Golden-roasted salmon with fresh herbs, charred lemon and a glossy pan sauce.
                </p>
                <div className="content-stretch cursor-pointer flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2012" data-name="Recipe actions">
                  <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2013" data-name="→@Open hero">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="View recipe ↗" />
                  </button>
                  <button className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[10px] relative rounded-[8px] shrink-0" data-node-id="5:2015" data-name="→@Save hero">
                    <div className="relative shrink-0 size-[18px]" data-node-id="5:2016" data-name="Save recipe">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSaveRecipe} />
                    </div>
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[14px] shadow-[0px_3px_8px_0px_#3824170d] shrink-0 w-[615px]" data-node-id="5:2018" data-name="Blood Orange Spritz">
              <a className="content-stretch cursor-pointer flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2019" data-name="→@Open drink">
                <div className="h-[184px] relative shrink-0 w-full" data-node-id="5:2020" data-name="Photography / drink">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotographyDrink} />
                </div>
              </a>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[14px] relative shrink-0 w-full" data-node-id="5:2021" data-name="Recipe card content">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2022" data-name="Category and time">
                  <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:2023" data-name="Drinks">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:2024">
                      Drinks
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="5:2025" data-name="Time">
                    <div className="relative shrink-0 size-[13px]" data-node-id="5:2026" data-name="Clock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#6d584b] text-[11px] whitespace-nowrap" data-node-id="5:2029">
                      10 min
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] min-h-[52px] relative shrink-0 text-[#3d3027] text-[23px] w-full" data-node-id="5:2030">
                  Blood Orange Spritz
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] min-h-[40px] not-italic relative shrink-0 text-[#6d584b] text-[13px] w-full" data-node-id="5:2031">
                  Tart blood orange, sparkling water and a sprig of rosemary.
                </p>
                <div className="content-stretch cursor-pointer flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2032" data-name="Recipe actions">
                  <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2033" data-name="→@Open drink">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="View recipe ↗" />
                  </a>
                  <button className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[10px] relative rounded-[8px] shrink-0" data-node-id="5:2035" data-name="→@Save drink">
                    <div className="relative shrink-0 size-[18px]" data-node-id="5:2036" data-name="Save recipe">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSaveRecipe} />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[17px] items-start relative shrink-0 w-full" data-node-id="5:2038" data-name="Recommended recipes">
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2039" data-name="Section heading">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px pb-[3px] relative" data-node-id="5:2040" data-name="Heading">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[11px] tracking-[1.43px] w-full" data-node-id="5:2041">
                A LITTLE INSPIRATION
              </p>
              <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.09] relative shrink-0 text-[#3d3027] text-[34px] w-full" data-node-id="5:2042">
                Recommended recipes
              </p>
            </div>
          </div>
          <div className="content-start flex flex-wrap gap-[18px] items-start relative shrink-0 w-full" data-node-id="5:2043" data-name="Recipe grid">
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[14px] shadow-[0px_3px_8px_0px_#3824170d] shrink-0 w-[615px]" data-node-id="5:2044" data-name="Fig & Ricotta Toast">
              <a className="content-stretch cursor-pointer flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2045" data-name="→@Open toast">
                <div className="h-[184px] relative shrink-0 w-full" data-node-id="5:2046" data-name="Photography / toast">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotographyToast} />
                </div>
              </a>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[14px] relative shrink-0 w-full" data-node-id="5:2047" data-name="Recipe card content">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2048" data-name="Category and time">
                  <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:2049" data-name="Breakfast">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:2050">
                      Breakfast
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="5:2051" data-name="Time">
                    <div className="relative shrink-0 size-[13px]" data-node-id="5:2052" data-name="Clock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#6d584b] text-[11px] whitespace-nowrap" data-node-id="5:2055">
                      15 min
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] min-h-[52px] relative shrink-0 text-[#3d3027] text-[23px] w-full" data-node-id="5:2056">{`Fig & Ricotta Toast`}</p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] min-h-[40px] not-italic relative shrink-0 text-[#6d584b] text-[13px] w-full" data-node-id="5:2057">
                  Honey-drizzled toast with fresh figs and whipped ricotta.
                </p>
                <div className="content-stretch cursor-pointer flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2058" data-name="Recipe actions">
                  <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2059" data-name="→@Open toast">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="View recipe ↗" />
                  </a>
                  <button className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[10px] relative rounded-[8px] shrink-0" data-node-id="5:2061" data-name="→@Save toast">
                    <div className="relative shrink-0 size-[18px]" data-node-id="5:2062" data-name="Save recipe">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSaveRecipe} />
                    </div>
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[14px] shadow-[0px_3px_8px_0px_#3824170d] shrink-0 w-[615px]" data-node-id="5:2064" data-name="Lemon Chicken & Orzo">
              <a className="content-stretch cursor-pointer flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2065" data-name="→@Open orzo">
                <div className="h-[184px] relative shrink-0 w-full" data-node-id="5:2066" data-name="Photography / orzo">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotographyOrzo} />
                </div>
              </a>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[14px] relative shrink-0 w-full" data-node-id="5:2067" data-name="Recipe card content">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2068" data-name="Category and time">
                  <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:2069" data-name="Lunch">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:2070">
                      Lunch
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="5:2071" data-name="Time">
                    <div className="relative shrink-0 size-[13px]" data-node-id="5:2072" data-name="Clock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#6d584b] text-[11px] whitespace-nowrap" data-node-id="5:2075">
                      40 min
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] min-h-[52px] relative shrink-0 text-[#3d3027] text-[23px] w-full" data-node-id="5:2076">{`Lemon Chicken & Orzo`}</p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] min-h-[40px] not-italic relative shrink-0 text-[#6d584b] text-[13px] w-full" data-node-id="5:2077">
                  Tender chicken and creamy lemon orzo, cooked in one pan.
                </p>
                <div className="content-stretch cursor-pointer flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2078" data-name="Recipe actions">
                  <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2079" data-name="→@Open orzo">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="View recipe ↗" />
                  </a>
                  <button className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[10px] relative rounded-[8px] shrink-0" data-node-id="5:2081" data-name="→@Save orzo">
                    <div className="relative shrink-0 size-[18px]" data-node-id="5:2082" data-name="Save recipe">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSaveRecipe} />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#efe5d8] content-stretch flex items-center justify-between overflow-clip p-[24px] relative rounded-[13px] shrink-0 w-full" data-node-id="5:2084" data-name="Community invitation">
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="5:2085" data-name="Invitation message">
            <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] relative shrink-0 text-[#3d3027] text-[32px] w-full" data-node-id="5:2086">
              Good food is even better shared.
            </p>
          </div>
          <a className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:2087" data-name="→Register">
            <ButtonPrimary className="bg-[#704a34] content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Share a recipe ↗" />
          </a>
        </div>
      </div>
      <div className="bg-[#3d3027] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2089" data-name="Footer">
        <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[96px] py-[31px] relative shrink-0 w-full" data-node-id="5:2090" data-name="Site footer">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2091" data-name="Footer navigation">
            <FooterBrand className="bg-[#3d3027] content-stretch flex gap-[8px] items-center relative rounded-[10px] shrink-0" />
            <div className="content-stretch cursor-pointer flex gap-[20px] items-center overflow-clip relative shrink-0" data-node-id="5:2093" data-name="Explore more">
              <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2094" data-name="→Explore">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#f5e8d9] text-[12px] text-left whitespace-nowrap" data-node-id="5:2095">
                  Explore
                </p>
              </a>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2096" data-name="→Saved">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#f5e8d9] text-[12px] text-left whitespace-nowrap" data-node-id="5:2097">
                  Saved
                </p>
              </button>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2098" data-name="→Create">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#f5e8d9] text-[12px] text-left whitespace-nowrap" data-node-id="5:2099">
                  Create
                </p>
              </button>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 text-[#e0cbba] text-[11px] w-full" data-node-id="5:2100" data-name="Footer details">
            <p className="font-['Inter:Regular'] font-normal relative shrink-0 whitespace-nowrap" data-node-id="5:2101">{`© 2026 Hearth & Thyme`}</p>
            <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 whitespace-pre" data-node-id="5:2102">{`◎   Pinterest   ·   Instagram`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}