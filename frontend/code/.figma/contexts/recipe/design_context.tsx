const assetPathPrefix = "./assets";
const imgThymeSprig = `${assetPathPrefix}/468300317a2b89a9.svg`;
const imgPhotoAvatar = `${assetPathPrefix}/a95c293f7cb677dc.png`;
const imgThymeSprig1 = `${assetPathPrefix}/3f08a3085934ffe1.svg`;
const imgPhotographyHero = `${assetPathPrefix}/e00a24a9f00867db.png`;
const imgPhotographyStep = `${assetPathPrefix}/c070e042348a72f0.png`;
const imgPhotographyPasta = `${assetPathPrefix}/24783f7d8216e153.png`;
const imgPhotographyOrzo = `${assetPathPrefix}/d05c168642ce9683.png`;
const imgPhotographyPeach = `${assetPathPrefix}/4c16dc89e696cedb.png`;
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

export default function Recipe1440() {
  return (
    <div className="bg-[#f8f3eb] content-stretch flex flex-col items-start relative size-full" data-node-id="5:2318" data-name="Recipe / 1440">
      <div className="bg-[#fffcf7] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2319" data-name="Header">
        <div className="border-[#e5d8c8] border-b border-solid content-stretch flex flex-col items-start overflow-clip px-[96px] py-[17px] relative shrink-0 w-full" data-node-id="5:2320" data-name="Site navigation">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2321" data-name="Navigation bar">
            <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:2322" data-name="→Signed-in home">
              <NavigationBrand className="content-stretch flex items-center relative rounded-[10px] shrink-0" />
            </button>
            <div className="content-stretch cursor-pointer flex gap-[31px] items-center overflow-clip relative shrink-0" data-node-id="5:2324" data-name="Primary links">
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2325" data-name="→Signed-in home">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2326">
                  Home
                </p>
              </button>
              <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2327" data-name="→Explore">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2328">
                  Explore
                </p>
              </a>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2329" data-name="→Saved">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2330">
                  Saved
                </p>
              </button>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2331" data-name="→Create">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2332">
                  Create
                </p>
              </button>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2333" data-name="→Profile">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2334">
                  Profile
                </p>
              </button>
            </div>
            <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2335" data-name="Account controls">
              <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="5:2336" data-name="→@Account">
                <Avatar className="content-stretch flex items-center relative rounded-[10px] shrink-0" />
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[16px] whitespace-nowrap" data-node-id="5:2338">
                  ⌄
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[44px] items-start min-h-[710px] pb-[60px] pt-[34px] px-[96px] relative shrink-0 w-full" data-node-id="5:2339" data-name="Main">
        <a className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:2340" data-name="→Explore">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[13px] text-left whitespace-nowrap" data-node-id="5:2341">
            ← Back to recipes
          </p>
        </a>
        <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip relative rounded-[18px] shrink-0 w-full" data-node-id="5:2342" data-name="Recipe overview">
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[600px]" data-node-id="5:2343" data-name="Main image">
            <div className="h-[437px] relative shrink-0 w-full" data-node-id="5:2344" data-name="Photography / hero">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotographyHero} />
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip p-[31px] relative" data-node-id="5:2345" data-name="Recipe summary">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] min-w-full not-italic relative shrink-0 text-[#704a34] text-[11px] tracking-[1.43px] w-[min-content] whitespace-pre-wrap" data-node-id="5:2346">{`DINNER  /  FROM THE COMMUNITY`}</p>
            <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] min-w-full relative shrink-0 text-[#3d3027] text-[50px] w-[min-content]" data-node-id="5:2347">{`Lemon & Thyme Roasted Salmon`}</p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#6d584b] text-[15px] w-[min-content]" data-node-id="5:2348">
              Golden-roasted salmon with fresh herbs, charred lemon and a glossy pan sauce. A simple centerpiece for slow evenings and good company.
            </p>
            <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="5:2349" data-name="Author byline">
              <div className="relative rounded-[16px] shrink-0 size-[32px]" data-node-id="5:2350" data-name="Photography / avatar">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgPhotoAvatar} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[13px] whitespace-nowrap" data-node-id="5:2351">
                By Elise Martin
              </p>
            </div>
            <div className="content-start flex flex-wrap gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2352" data-name="Recipe metrics">
              <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:2353" data-name="Prep · 10 min">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:2354">
                  Prep · 10 min
                </p>
              </div>
              <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:2355" data-name="Cook · 25 min">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:2356">
                  Cook · 25 min
                </p>
              </div>
              <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:2357" data-name="Easy">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:2358">
                  Easy
                </p>
              </div>
              <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:2359" data-name="Serves 4">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:2360">
                  Serves 4
                </p>
              </div>
            </div>
            <div className="content-start flex flex-wrap gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2361" data-name="Recipe actions">
              <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:2362" data-name="→@Save hero">
                <ButtonPrimary className="bg-[#704a34] content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Save Recipe" />
              </button>
              <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2364" data-name="→@Share">
                <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Share Recipe" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2366" data-name="Cooking guide">
          <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[22px] relative rounded-[14px] shrink-0 w-[331px]" data-node-id="5:2367" data-name="Ingredients checklist">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[11px] tracking-[1.43px] w-full" data-node-id="5:2368">
              01 / WHAT YOU NEED
            </p>
            <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] relative shrink-0 text-[#3d3027] text-[29px] w-full" data-node-id="5:2369">
              Ingredients
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] not-italic relative shrink-0 text-[#6d584b] text-[13px] w-full" data-node-id="5:2370">
              Check each ingredient as you go.
            </p>
            <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:2371" data-name="Divider" />
            <button className="content-stretch cursor-pointer flex gap-[9px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2372" data-name="→@Check 0">
              <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[4px] shrink-0 size-[17px]" data-node-id="5:2373" data-name="Checkbox 0" />
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[#3d3027] text-[13px] text-left" data-node-id="5:2375">
                1 large salmon fillet (about 700 g)
              </p>
            </button>
            <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:2376" data-name="Divider" />
            <button className="content-stretch cursor-pointer flex gap-[9px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2377" data-name="→@Check 1">
              <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[4px] shrink-0 size-[17px]" data-node-id="5:2378" data-name="Checkbox 1" />
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[#3d3027] text-[13px] text-left" data-node-id="5:2380">
                2 lemons, thinly sliced
              </p>
            </button>
            <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:2381" data-name="Divider" />
            <button className="content-stretch cursor-pointer flex gap-[9px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2382" data-name="→@Check 2">
              <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[4px] shrink-0 size-[17px]" data-node-id="5:2383" data-name="Checkbox 2" />
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[#3d3027] text-[13px] text-left" data-node-id="5:2385">
                3 tbsp extra-virgin olive oil
              </p>
            </button>
            <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:2386" data-name="Divider" />
            <button className="content-stretch cursor-pointer flex gap-[9px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2387" data-name="→@Check 3">
              <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[4px] shrink-0 size-[17px]" data-node-id="5:2388" data-name="Checkbox 3" />
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[#3d3027] text-[13px] text-left" data-node-id="5:2390">
                4 sprigs fresh thyme
              </p>
            </button>
            <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:2391" data-name="Divider" />
            <button className="content-stretch cursor-pointer flex gap-[9px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2392" data-name="→@Check 4">
              <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[4px] shrink-0 size-[17px]" data-node-id="5:2393" data-name="Checkbox 4" />
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[#3d3027] text-[13px] text-left" data-node-id="5:2395">
                2 cloves garlic, finely grated
              </p>
            </button>
            <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:2396" data-name="Divider" />
            <button className="content-stretch cursor-pointer flex gap-[9px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2397" data-name="→@Check 5">
              <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[4px] shrink-0 size-[17px]" data-node-id="5:2398" data-name="Checkbox 5" />
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[#3d3027] text-[13px] text-left" data-node-id="5:2400">
                1 tsp flaky sea salt
              </p>
            </button>
            <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:2401" data-name="Divider" />
            <button className="content-stretch cursor-pointer flex gap-[9px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2402" data-name="→@Check 6">
              <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[4px] shrink-0 size-[17px]" data-node-id="5:2403" data-name="Checkbox 6" />
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[#3d3027] text-[13px] text-left" data-node-id="5:2405">
                ½ tsp cracked black pepper
              </p>
            </button>
          </div>
          <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[15px] items-start min-w-px overflow-clip p-[24px] relative rounded-[14px]" data-node-id="5:2406" data-name="Cooking instructions">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[11px] tracking-[1.43px] w-full" data-node-id="5:2407">
              02 / LET’S COOK
            </p>
            <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] relative shrink-0 text-[#3d3027] text-[29px] w-full" data-node-id="5:2408">
              Cooking instructions
            </p>
            <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:2409" data-name="Divider" />
            <div className="content-stretch flex gap-[11px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2410" data-name="Step 1">
              <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:2411" data-name="01">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:2412">
                  01
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start leading-[1.5] min-w-px not-italic overflow-clip relative" data-node-id="5:2413" data-name="Step instructions">
                <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#3d3027] text-[17px] w-full" data-node-id="5:2414">
                  Prep the oven
                </p>
                <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6d584b] text-[14px] w-full" data-node-id="5:2415">
                  Heat the oven to 200°C / 400°F. Pat the salmon dry. Layer half the lemon slices in a roasting dish.
                </p>
              </div>
            </div>
            <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:2416" data-name="Divider" />
            <div className="content-stretch flex gap-[11px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2417" data-name="Step 2">
              <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:2418" data-name="02">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:2419">
                  02
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start leading-[1.5] min-w-px not-italic overflow-clip relative" data-node-id="5:2420" data-name="Step instructions">
                <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#3d3027] text-[17px] w-full" data-node-id="5:2421">
                  Season the salmon
                </p>
                <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6d584b] text-[14px] w-full" data-node-id="5:2422">
                  Whisk the oil, lemon juice, garlic, thyme, salt and pepper. Brush over the salmon and top with the remaining lemon.
                </p>
              </div>
            </div>
            <div className="h-[215px] relative rounded-[11px] shrink-0 w-full" data-node-id="5:2423" data-name="Photography / step">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[11px] size-full" src={imgPhotographyStep} />
            </div>
            <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:2424" data-name="Divider" />
            <div className="content-stretch flex gap-[11px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2425" data-name="Step 3">
              <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:2426" data-name="03">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:2427">
                  03
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start leading-[1.5] min-w-px not-italic overflow-clip relative" data-node-id="5:2428" data-name="Step instructions">
                <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#3d3027] text-[17px] w-full" data-node-id="5:2429">
                  Roast and rest
                </p>
                <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6d584b] text-[14px] w-full" data-node-id="5:2430">
                  Roast for about 25 minutes, until the salmon reaches 63°C / 145°F in the thickest part. Rest for 5 minutes and spoon over the pan juices.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[17px] items-start relative shrink-0 w-full" data-node-id="5:2431" data-name="Similar recipes">
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2432" data-name="Section heading">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px pb-[3px] relative" data-node-id="5:2433" data-name="Heading">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[11px] tracking-[1.43px] w-full" data-node-id="5:2434">
                KEEP COOKING
              </p>
              <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.09] relative shrink-0 text-[#3d3027] text-[34px] w-full" data-node-id="5:2435">
                Similar recipes
              </p>
            </div>
          </div>
          <div className="content-start flex flex-wrap gap-[18px] items-start relative shrink-0 w-full" data-node-id="5:2436" data-name="Recipe grid">
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[14px] shadow-[0px_3px_8px_0px_#3824170d] shrink-0 w-[615px]" data-node-id="5:2437" data-name="Wild Mushroom Tagliatelle">
              <a className="content-stretch cursor-pointer flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2438" data-name="→@Open pasta">
                <div className="h-[184px] relative shrink-0 w-full" data-node-id="5:2439" data-name="Photography / pasta">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotographyPasta} />
                </div>
              </a>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[14px] relative shrink-0 w-full" data-node-id="5:2440" data-name="Recipe card content">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2441" data-name="Category and time">
                  <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:2442" data-name="Dinner">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:2443">
                      Dinner
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="5:2444" data-name="Time">
                    <div className="relative shrink-0 size-[13px]" data-node-id="5:2445" data-name="Clock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#6d584b] text-[11px] whitespace-nowrap" data-node-id="5:2448">
                      30 min
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] min-h-[52px] relative shrink-0 text-[#3d3027] text-[23px] w-full" data-node-id="5:2449">
                  Wild Mushroom Tagliatelle
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] min-h-[40px] not-italic relative shrink-0 text-[#6d584b] text-[13px] w-full" data-node-id="5:2450">
                  Silky ribbons of pasta with browned mushrooms, thyme and parmesan.
                </p>
                <div className="content-stretch cursor-pointer flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2451" data-name="Recipe actions">
                  <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2452" data-name="→@Open pasta">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="View recipe ↗" />
                  </a>
                  <button className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[10px] relative rounded-[8px] shrink-0" data-node-id="5:2454" data-name="→@Save pasta">
                    <div className="relative shrink-0 size-[18px]" data-node-id="5:2455" data-name="Save recipe">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSaveRecipe} />
                    </div>
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[14px] shadow-[0px_3px_8px_0px_#3824170d] shrink-0 w-[615px]" data-node-id="5:2457" data-name="Lemon Chicken & Orzo">
              <a className="content-stretch cursor-pointer flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2458" data-name="→@Open orzo">
                <div className="h-[184px] relative shrink-0 w-full" data-node-id="5:2459" data-name="Photography / orzo">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotographyOrzo} />
                </div>
              </a>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[14px] relative shrink-0 w-full" data-node-id="5:2460" data-name="Recipe card content">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2461" data-name="Category and time">
                  <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:2462" data-name="Lunch">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:2463">
                      Lunch
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="5:2464" data-name="Time">
                    <div className="relative shrink-0 size-[13px]" data-node-id="5:2465" data-name="Clock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#6d584b] text-[11px] whitespace-nowrap" data-node-id="5:2468">
                      40 min
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] min-h-[52px] relative shrink-0 text-[#3d3027] text-[23px] w-full" data-node-id="5:2469">{`Lemon Chicken & Orzo`}</p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] min-h-[40px] not-italic relative shrink-0 text-[#6d584b] text-[13px] w-full" data-node-id="5:2470">
                  Tender chicken and creamy lemon orzo, cooked in one pan.
                </p>
                <div className="content-stretch cursor-pointer flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2471" data-name="Recipe actions">
                  <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2472" data-name="→@Open orzo">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="View recipe ↗" />
                  </a>
                  <button className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[10px] relative rounded-[8px] shrink-0" data-node-id="5:2474" data-name="→@Save orzo">
                    <div className="relative shrink-0 size-[18px]" data-node-id="5:2475" data-name="Save recipe">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSaveRecipe} />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[17px] items-start relative shrink-0 w-full" data-node-id="5:2477" data-name="More from Elise Martin">
          <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2478" data-name="Section heading">
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px pb-[3px] relative" data-node-id="5:2479" data-name="Heading">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[11px] tracking-[1.43px] w-full" data-node-id="5:2480">
                FROM THE SAME KITCHEN
              </p>
              <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.09] relative shrink-0 text-[#3d3027] text-[34px] w-full" data-node-id="5:2481">
                More from Elise Martin
              </p>
            </div>
          </div>
          <div className="content-start flex flex-wrap gap-y-[18px] items-start relative shrink-0 w-full" data-node-id="5:2482" data-name="Recipe grid">
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[14px] shadow-[0px_3px_8px_0px_#3824170d] shrink-0 w-[404px]" data-node-id="5:2483" data-name="Grilled Peach Panzanella">
              <a className="content-stretch cursor-pointer flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2484" data-name="→@Open peach">
                <div className="h-[207px] relative shrink-0 w-full" data-node-id="5:2485" data-name="Photography / peach">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPhotographyPeach} />
                </div>
              </a>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[14px] relative shrink-0 w-full" data-node-id="5:2486" data-name="Recipe card content">
                <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2487" data-name="Category and time">
                  <div className="bg-[#efe5d8] content-stretch flex items-center overflow-clip p-[7px] relative rounded-[6px] shrink-0" data-node-id="5:2488" data-name="Salads">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:2489">
                      Salads
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="5:2490" data-name="Time">
                    <div className="relative shrink-0 size-[13px]" data-node-id="5:2491" data-name="Clock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.5] not-italic relative shrink-0 text-[#6d584b] text-[11px] whitespace-nowrap" data-node-id="5:2494">
                      25 min
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.09] min-h-[52px] relative shrink-0 text-[#3d3027] text-[23px] w-full" data-node-id="5:2495">
                  Grilled Peach Panzanella
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.5] min-h-[40px] not-italic relative shrink-0 text-[#6d584b] text-[13px] w-full" data-node-id="5:2496">
                  Juicy peaches, torn bread and basil tossed with creamy burrata.
                </p>
                <div className="content-stretch cursor-pointer flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2497" data-name="Recipe actions">
                  <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2498" data-name="→@Open peach">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="View recipe ↗" />
                  </a>
                  <button className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[10px] relative rounded-[8px] shrink-0" data-node-id="5:2500" data-name="→@Save peach">
                    <div className="relative shrink-0 size-[18px]" data-node-id="5:2501" data-name="Save recipe">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSaveRecipe} />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#3d3027] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2503" data-name="Footer">
        <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[96px] py-[31px] relative shrink-0 w-full" data-node-id="5:2504" data-name="Site footer">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2505" data-name="Footer navigation">
            <FooterBrand className="bg-[#3d3027] content-stretch flex gap-[8px] items-center relative rounded-[10px] shrink-0" />
            <div className="content-stretch cursor-pointer flex gap-[20px] items-center overflow-clip relative shrink-0" data-node-id="5:2507" data-name="Explore more">
              <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2508" data-name="→Explore">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#f5e8d9] text-[12px] text-left whitespace-nowrap" data-node-id="5:2509">
                  Explore
                </p>
              </a>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2510" data-name="→Saved">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#f5e8d9] text-[12px] text-left whitespace-nowrap" data-node-id="5:2511">
                  Saved
                </p>
              </button>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2512" data-name="→Create">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#f5e8d9] text-[12px] text-left whitespace-nowrap" data-node-id="5:2513">
                  Create
                </p>
              </button>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 text-[#e0cbba] text-[11px] w-full" data-node-id="5:2514" data-name="Footer details">
            <p className="font-['Inter:Regular'] font-normal relative shrink-0 whitespace-nowrap" data-node-id="5:2515">{`© 2026 Hearth & Thyme`}</p>
            <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 whitespace-pre" data-node-id="5:2516">{`◎   Pinterest   ·   Instagram`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}