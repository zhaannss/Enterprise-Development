const assetPathPrefix = "./assets";
const imgThymeSprig = `${assetPathPrefix}/468300317a2b89a9.svg`;
const imgPhotoAvatar = `${assetPathPrefix}/a95c293f7cb677dc.png`;
const imgThymeSprig1 = `${assetPathPrefix}/3f08a3085934ffe1.svg`;
const imgPhotographyHero = `${assetPathPrefix}/e00a24a9f00867db.png`;
const imgClock = `${assetPathPrefix}/d3ab522d60d14bc8.svg`;
const imgRemoveFromSaved = `${assetPathPrefix}/57592c6f0746bcd6.svg`;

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

function Avatar({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex items-center relative rounded-[10px]"} data-node-id="4:313" data-name="Avatar">
      <div className="relative rounded-[19px] shrink-0 size-[37px]" data-node-id="4:314" data-name="Photo / avatar">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[19px] size-full" src={imgPhotoAvatar} />
      </div>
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

export default function Saved1440() {
  return (
    <div className="bg-[#f8f3eb] content-stretch flex flex-col items-start relative size-full" data-node-id="5:2517" data-name="Saved / 1440">
      <div className="bg-[#fffcf7] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2518" data-name="Header">
        <div className="border-[#e5d8c8] border-b border-solid content-stretch flex flex-col items-start overflow-clip px-[96px] py-[17px] relative shrink-0 w-full" data-node-id="5:2519" data-name="Site navigation">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2520" data-name="Navigation bar">
            <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:2521" data-name="→Signed-in home">
              <NavigationBrand className="content-stretch flex items-center relative rounded-[10px] shrink-0" />
            </button>
            <div className="content-stretch cursor-pointer flex gap-[31px] items-center overflow-clip relative shrink-0" data-node-id="5:2523" data-name="Primary links">
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2524" data-name="→Signed-in home">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2525">
                  Home
                </p>
              </button>
              <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2526" data-name="→Explore">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2527">
                  Explore
                </p>
              </a>
              <button className="border-[#c58b5b] border-b-2 border-solid content-stretch flex items-center overflow-clip pb-[4px] relative shrink-0" data-node-id="5:2528" data-name="→Saved">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[13px] text-left whitespace-nowrap" data-node-id="5:2529">
                  Saved
                </p>
              </button>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2530" data-name="→Create">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2531">
                  Create
                </p>
              </button>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2532" data-name="→Profile">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2533">
                  Profile
                </p>
              </button>
            </div>
            <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2534" data-name="Account controls">
              <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="5:2535" data-name="→@Account">
                <Avatar className="content-stretch flex items-center relative rounded-[10px] shrink-0" />
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[16px] whitespace-nowrap" data-node-id="5:2537">
                  ⌄
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[44px] items-start min-h-[710px] pb-[60px] pt-[34px] px-[96px] relative shrink-0 w-full" data-node-id="5:2538" data-name="Main">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[9px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2539" data-name="Page introduction">
          <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[11px] tracking-[1.43px] w-full" data-node-id="5:2540">
            YOUR PERSONAL COOKBOOK
          </p>
          <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.09] relative shrink-0 text-[#3d3027] text-[56px] w-full" data-node-id="5:2541">
            My Saved Recipes
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[1.5] not-italic relative shrink-0 text-[#6d584b] text-[15px] w-full" data-node-id="5:2542">
            Keep the dishes you love close, and come back whenever inspiration strikes.
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[17px] items-start relative shrink-0 w-full" data-node-id="5:2543" data-name="1 saved recipe">
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2544" data-name="Section heading">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px pb-[3px] relative" data-node-id="5:2545" data-name="Heading">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[11px] tracking-[1.43px] w-full" data-node-id="5:2546">
                YOUR COLLECTION
              </p>
              <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.09] relative shrink-0 text-[#3d3027] text-[34px] w-full" data-node-id="5:2547">
                Your saved collection
              </p>
            </div>
          </div>
          <div className="content-start flex flex-wrap gap-[18px] items-start relative shrink-0 w-full" data-node-id="5:2548" data-name="Recipe grid">
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[14px] shadow-[0px_3px_8px_0px_#3824170d] shrink-0 w-[404px]" data-node-id="5:2549" data-name="Saved card hero">
              <button className="content-stretch cursor-pointer flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2550" data-name="→@Open hero">
                <div className="h-[207px] relative shrink-0 w-full" data-node-id="5:2551" data-name="Photography / hero">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotographyHero} />
                </div>
              </button>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[14px] relative shrink-0 w-full" data-node-id="5:2552" data-name="Recipe card content">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2553" data-name="Category and time">
                  <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:2554" data-name="Dinner">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:2555">
                      Dinner
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="5:2556" data-name="Time">
                    <div className="relative shrink-0 size-[13px]" data-node-id="5:2557" data-name="Clock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#6d584b] text-[11px] whitespace-nowrap" data-node-id="5:2560">
                      35 min
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] min-h-[52px] relative shrink-0 text-[#3d3027] text-[23px] w-full" data-node-id="5:2561">{`Lemon & Thyme Roasted Salmon`}</p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] min-h-[40px] not-italic relative shrink-0 text-[#6d584b] text-[13px] w-full" data-node-id="5:2562">
                  Golden-roasted salmon with fresh herbs, charred lemon and a glossy pan sauce.
                </p>
                <div className="content-stretch cursor-pointer flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2563" data-name="Recipe actions">
                  <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2564" data-name="→Saved recipe detail">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="View recipe ↗" />
                  </a>
                  <button className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[10px] relative rounded-[8px] shrink-0" data-node-id="5:2566" data-name="→@Unsave collection">
                    <div className="relative shrink-0 size-[18px]" data-node-id="5:2567" data-name="Remove from saved">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRemoveFromSaved} />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[11px] tracking-[1.43px] w-full whitespace-pre-wrap" data-node-id="5:2689">{`BOOKMARKING CONCEPT  /  SAMPLE DATA`}</p>
      </div>
      <div className="bg-[#3d3027] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2690" data-name="Footer">
        <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[96px] py-[31px] relative shrink-0 w-full" data-node-id="5:2691" data-name="Site footer">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2692" data-name="Footer navigation">
            <FooterBrand className="bg-[#3d3027] content-stretch flex gap-[8px] items-center relative rounded-[10px] shrink-0" />
            <div className="content-stretch cursor-pointer flex gap-[20px] items-center overflow-clip relative shrink-0" data-node-id="5:2694" data-name="Explore more">
              <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2695" data-name="→Explore">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#f5e8d9] text-[12px] text-left whitespace-nowrap" data-node-id="5:2696">
                  Explore
                </p>
              </a>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2697" data-name="→Saved">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#f5e8d9] text-[12px] text-left whitespace-nowrap" data-node-id="5:2698">
                  Saved
                </p>
              </button>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2699" data-name="→Create">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#f5e8d9] text-[12px] text-left whitespace-nowrap" data-node-id="5:2700">
                  Create
                </p>
              </button>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 text-[#e0cbba] text-[11px] w-full" data-node-id="5:2701" data-name="Footer details">
            <p className="font-['Inter:Regular'] font-normal relative shrink-0 whitespace-nowrap" data-node-id="5:2702">{`© 2026 Hearth & Thyme`}</p>
            <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 whitespace-pre" data-node-id="5:2703">{`◎   Pinterest   ·   Instagram`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}