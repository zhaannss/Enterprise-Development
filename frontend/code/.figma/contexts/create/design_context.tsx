const assetPathPrefix = "./assets";
const imgThymeSprig = `${assetPathPrefix}/468300317a2b89a9.svg`;
const imgPhotoAvatar = `${assetPathPrefix}/a95c293f7cb677dc.png`;
const imgThymeSprig1 = `${assetPathPrefix}/3f08a3085934ffe1.svg`;
const imgPhotographyHero = `${assetPathPrefix}/e00a24a9f00867db.png`;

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

export default function Create1440() {
  return (
    <div className="bg-[#f8f3eb] content-stretch flex flex-col items-start relative size-full" data-node-id="5:2704" data-name="Create / 1440">
      <div className="bg-[#fffcf7] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2705" data-name="Header">
        <div className="border-[#e5d8c8] border-b border-solid content-stretch flex flex-col items-start overflow-clip px-[96px] py-[17px] relative shrink-0 w-full" data-node-id="5:2706" data-name="Site navigation">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2707" data-name="Navigation bar">
            <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:2708" data-name="→Signed-in home">
              <NavigationBrand className="content-stretch flex items-center relative rounded-[10px] shrink-0" />
            </button>
            <div className="content-stretch cursor-pointer flex gap-[31px] items-center overflow-clip relative shrink-0" data-node-id="5:2710" data-name="Primary links">
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2711" data-name="→Signed-in home">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2712">
                  Home
                </p>
              </button>
              <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2713" data-name="→Explore">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2714">
                  Explore
                </p>
              </a>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2715" data-name="→Saved">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2716">
                  Saved
                </p>
              </button>
              <button className="border-[#c58b5b] border-b-2 border-solid content-stretch flex items-center overflow-clip pb-[4px] relative shrink-0" data-node-id="5:2717" data-name="→Create">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[13px] text-left whitespace-nowrap" data-node-id="5:2718">
                  Create
                </p>
              </button>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2719" data-name="→Profile">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:2720">
                  Profile
                </p>
              </button>
            </div>
            <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2721" data-name="Account controls">
              <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="5:2722" data-name="→@Account">
                <Avatar className="content-stretch flex items-center relative rounded-[10px] shrink-0" />
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[16px] whitespace-nowrap" data-node-id="5:2724">
                  ⌄
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[26px] items-start min-h-[710px] overflow-clip pb-[48px] pt-[36px] px-[96px] relative shrink-0 w-full" data-node-id="5:2725" data-name="Main">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2726" data-name="Page introduction">
          <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-full whitespace-pre-wrap" data-node-id="5:2727">{`THE COMMUNITY COOKBOOK  /  CONTRIBUTOR STUDIO`}</p>
          <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[53px] w-full" data-node-id="5:2728">
            Create a recipe
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[15px] w-full" data-node-id="5:2729">
            Share something delicious. A SENIOR reviewer will check it before it goes live.
          </p>
        </div>
        <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2730" data-name="Editor layout">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip relative" data-node-id="5:2731" data-name="Recipe editor">
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[22px] relative rounded-[14px] shrink-0 w-full" data-node-id="5:2732" data-name="Basic information">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-full" data-node-id="5:2733">
                01 / BASICS
              </p>
              <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[27px] w-full" data-node-id="5:2734">
                Basic information
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] w-full" data-node-id="5:2735">
                Start with a title and a short description of the dish.
              </p>
              <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2736" data-name="Recipe title field">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2737">
                  Recipe title
                </p>
                <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2738" data-name="Input · Recipe title">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2739">{`Lemon & Thyme Roasted Salmon`}</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2740" data-name="Short description field">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2741">
                  Short description
                </p>
                <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center min-h-[76px] overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2742" data-name="Input · Short description">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2743">
                    Golden-roasted salmon with fresh herbs, charred lemon and a glossy pan sauce.
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2744" data-name="Recipe category field">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2745">
                  Recipe category
                </p>
                <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2746" data-name="→@Editor category">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px] whitespace-pre-wrap" data-node-id="5:2747">{`Dinner   ⌄`}</p>
                </div>
              </div>
              <div className="bg-[#efe5d8] border border-[#e5d8c8] border-solid content-stretch flex gap-[10px] items-center overflow-clip p-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="5:2748" data-name="Main recipe image">
                <div className="h-[46px] relative rounded-[6px] shrink-0 w-[62px]" data-node-id="5:2749" data-name="Photography / hero">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgPhotographyHero} />
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative" data-node-id="5:2750" data-name="Image attachment">
                  <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2751">
                    Main recipe image
                  </p>
                  <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6d584b] text-[11px] w-full" data-node-id="5:2752">
                    salmon.jpg · Demo attachment
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2753" data-name="→@Upload">
                  <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Change image" />
                </div>
              </div>
            </div>
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[22px] relative rounded-[14px] shrink-0 w-full" data-node-id="5:2755" data-name="Recipe details">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-full" data-node-id="5:2756">
                02 / DETAILS
              </p>
              <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[27px] w-full" data-node-id="5:2757">
                Recipe details
              </p>
              <div className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2758" data-name="Cooking metrics">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="5:2759" data-name="Preparation time field">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2760">
                    Preparation time
                  </p>
                  <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2761" data-name="Input · Preparation time">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2762">
                      10 min
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="5:2763" data-name="Cooking time field">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2764">
                    Cooking time
                  </p>
                  <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2765" data-name="Input · Cooking time">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2766">
                      25 min
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="5:2767" data-name="Servings field">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2768">
                    Servings
                  </p>
                  <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2769" data-name="Input · Servings">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2770">
                      4
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="5:2771" data-name="Difficulty field">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2772">
                    Difficulty
                  </p>
                  <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2773" data-name="→@Difficulty">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px] whitespace-pre-wrap" data-node-id="5:2774">{`Easy   ⌄`}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[22px] relative rounded-[14px] shrink-0 w-full" data-node-id="5:2775" data-name="Ingredients">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-[min-content]" data-node-id="5:2776">
                03 / INGREDIENTS
              </p>
              <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.1] min-w-full relative shrink-0 text-[#3d3027] text-[27px] w-[min-content]" data-node-id="5:2777">
                Ingredients
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[#6d584b] text-[13px] w-[min-content]" data-node-id="5:2778">
                List every ingredient with its quantity and unit.
              </p>
              <div className="bg-[#efe5d8] content-stretch flex flex-col gap-[6px] items-start overflow-clip p-[8px] relative rounded-[9px] shrink-0 w-full" data-node-id="5:2779" data-name="Ingredient row 0">
                <div className="content-stretch flex gap-[7px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2780" data-name="Ingredient and actions">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="5:2781" data-name="Ingredient field">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2782">
                      Ingredient
                    </p>
                    <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2783" data-name="Input · Ingredient">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2784">
                        Salmon fillet
                      </p>
                    </div>
                  </div>
                  <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:2785" data-name="→@Remove ingredient 0">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Remove" />
                  </button>
                </div>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2787" data-name="Quantity and unit">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="5:2788" data-name="Quantity field">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2789">
                      Quantity
                    </p>
                    <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2790" data-name="Input · Quantity">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2791">
                        700
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="5:2792" data-name="Unit field">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2793">
                      Unit
                    </p>
                    <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2794" data-name="Input · Unit">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2795">
                        g
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#efe5d8] content-stretch flex flex-col gap-[6px] items-start overflow-clip p-[8px] relative rounded-[9px] shrink-0 w-full" data-node-id="5:2796" data-name="Ingredient row 1">
                <div className="content-stretch flex gap-[7px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2797" data-name="Ingredient and actions">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="5:2798" data-name="Ingredient field">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2799">
                      Ingredient
                    </p>
                    <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2800" data-name="Input · Ingredient">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2801">
                        Lemon
                      </p>
                    </div>
                  </div>
                  <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:2802" data-name="→@Remove ingredient 1">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Remove" />
                  </button>
                </div>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2804" data-name="Quantity and unit">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="5:2805" data-name="Quantity field">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2806">
                      Quantity
                    </p>
                    <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2807" data-name="Input · Quantity">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2808">
                        2
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="5:2809" data-name="Unit field">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2810">
                      Unit
                    </p>
                    <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2811" data-name="Input · Unit">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2812">
                        whole
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#efe5d8] content-stretch flex flex-col gap-[6px] items-start overflow-clip p-[8px] relative rounded-[9px] shrink-0 w-full" data-node-id="5:2813" data-name="Ingredient row 2">
                <div className="content-stretch flex gap-[7px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2814" data-name="Ingredient and actions">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="5:2815" data-name="Ingredient field">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2816">
                      Ingredient
                    </p>
                    <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2817" data-name="Input · Ingredient">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2818">
                        Olive oil
                      </p>
                    </div>
                  </div>
                  <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:2819" data-name="→@Remove ingredient 2">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Remove" />
                  </button>
                </div>
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:2821" data-name="Quantity and unit">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="5:2822" data-name="Quantity field">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2823">
                      Quantity
                    </p>
                    <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2824" data-name="Input · Quantity">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2825">
                        3
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip relative" data-node-id="5:2826" data-name="Unit field">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2827">
                      Unit
                    </p>
                    <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2828" data-name="Input · Unit">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2829">
                        tbsp
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:2847" data-name="→@Add ingredient">
                <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="+ Add Ingredient" />
              </button>
            </div>
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[22px] relative rounded-[14px] shrink-0 w-full" data-node-id="5:2849" data-name="Cooking instructions">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-[min-content]" data-node-id="5:2850">
                04 / METHOD
              </p>
              <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.1] min-w-full relative shrink-0 text-[#3d3027] text-[27px] w-[min-content]" data-node-id="5:2851">
                Cooking instructions
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[#6d584b] text-[13px] w-[min-content]" data-node-id="5:2852">
                Write each step as a clear action.
              </p>
              <div className="bg-[#efe5d8] content-stretch flex flex-col gap-[7px] items-start overflow-clip p-[10px] relative rounded-[9px] shrink-0 w-full" data-node-id="5:2853" data-name="Editorial step 0">
                <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2854" data-name="Step 1 field">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2855">
                    Step 1
                  </p>
                  <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center min-h-[76px] overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2856" data-name="Input · Step 1">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2857">
                      Heat the oven to 200°C / 400°F and layer lemon slices in a roasting dish.
                    </p>
                  </div>
                </div>
                <div className="content-start flex flex-wrap gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2858" data-name="Step controls">
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2859" data-name="→@Upload">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="+ Add photo" />
                  </div>
                  <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:2861" data-name="→@Remove step 0">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Remove step" />
                  </button>
                </div>
              </div>
              <div className="bg-[#efe5d8] content-stretch flex flex-col gap-[7px] items-start overflow-clip p-[10px] relative rounded-[9px] shrink-0 w-full" data-node-id="5:2863" data-name="Editorial step 1">
                <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2864" data-name="Step 2 field">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2865">
                    Step 2
                  </p>
                  <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center min-h-[76px] overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2866" data-name="Input · Step 2">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2867">
                      Brush the salmon with olive oil, lemon, garlic and thyme.
                    </p>
                  </div>
                </div>
                <div className="content-start flex flex-wrap gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2868" data-name="Step controls">
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2869" data-name="→@Upload">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="+ Add photo" />
                  </div>
                  <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:2871" data-name="→@Remove step 1">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Remove step" />
                  </button>
                </div>
              </div>
              <div className="bg-[#efe5d8] content-stretch flex flex-col gap-[7px] items-start overflow-clip p-[10px] relative rounded-[9px] shrink-0 w-full" data-node-id="5:2873" data-name="Editorial step 2">
                <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2874" data-name="Step 3 field">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#3d3027] text-[13px] w-full" data-node-id="5:2875">
                    Step 3
                  </p>
                  <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center min-h-[76px] overflow-clip p-[11px] relative rounded-[8px] shrink-0 w-full" data-node-id="5:2876" data-name="Input · Step 3">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:2877">
                      Roast for about 25 minutes, then rest for 5 minutes.
                    </p>
                  </div>
                </div>
                <div className="content-start flex flex-wrap gap-[7px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2878" data-name="Step controls">
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2879" data-name="→@Upload">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="+ Add photo" />
                  </div>
                  <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:2881" data-name="→@Remove step 2">
                    <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Remove step" />
                  </button>
                </div>
              </div>
              <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:2893" data-name="→@Add step">
                <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="+ Add Step" />
              </button>
            </div>
            <div className="content-start cursor-pointer flex flex-wrap gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2895" data-name="Submission actions">
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2896" data-name="→@Submit">
                <ButtonPrimary className="bg-[#704a34] content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Submit for Approval →" />
              </button>
              <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2898" data-name="→Recipe preview">
                <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Preview Recipe" />
              </a>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip relative shrink-0 w-[290px]" data-node-id="5:2900" data-name="Publishing guidance">
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[22px] relative rounded-[14px] shrink-0 w-full" data-node-id="5:2901" data-name="Approval guidance">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-full" data-node-id="5:2902">
                BEFORE YOU SHARE
              </p>
              <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[27px] w-full" data-node-id="5:2903">
                From kitchen to community
              </p>
              <div className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[0] not-italic relative shrink-0 text-[#6d584b] text-[14px] w-full whitespace-pre-wrap" data-node-id="5:2904">
                <p className="leading-[1.45] mb-0">{`01  Add your recipe details.`}</p>
                <p className="leading-[1.45] mb-0">{`02  Preview your recipe.`}</p>
                <p className="leading-[1.45]">{`03  Submit it for SENIOR review.`}</p>
              </div>
              <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:2905" data-name="Divider" />
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] w-full" data-node-id="5:2906">
                Your recipe will stay in MODERATION until a reviewer approves it.
              </p>
            </div>
            <div className="[word-break:break-word] bg-[#efe5d8] content-stretch flex flex-col gap-[7px] items-start leading-[1.45] not-italic overflow-clip p-[15px] relative rounded-[11px] shrink-0 w-full" data-node-id="5:2907" data-name="Implementation note">
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-full" data-node-id="5:2908">
                CURRENT BACKEND
              </p>
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6d584b] text-[12px] w-full" data-node-id="5:2909">
                Recipe creation sends a businessKey and title. Ingredients, media, category and other details in this prototype are frontend concepts.
              </p>
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#6d584b] text-[12px] w-full" data-node-id="5:2910">
                Save Draft is proposed; it isn’t enabled here.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#3d3027] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:2911" data-name="Footer">
        <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[96px] py-[31px] relative shrink-0 w-full" data-node-id="5:2912" data-name="Site footer">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:2913" data-name="Footer navigation">
            <FooterBrand className="bg-[#3d3027] content-stretch flex gap-[8px] items-center relative rounded-[10px] shrink-0" />
            <div className="content-stretch cursor-pointer flex gap-[20px] items-center overflow-clip relative shrink-0" data-node-id="5:2915" data-name="Explore more">
              <a className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2916" data-name="→Explore">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#f5e8d9] text-[12px] text-left whitespace-nowrap" data-node-id="5:2917">
                  Explore
                </p>
              </a>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2918" data-name="→Saved">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#f5e8d9] text-[12px] text-left whitespace-nowrap" data-node-id="5:2919">
                  Saved
                </p>
              </button>
              <button className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:2920" data-name="→Create">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#f5e8d9] text-[12px] text-left whitespace-nowrap" data-node-id="5:2921">
                  Create
                </p>
              </button>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.45] not-italic overflow-clip relative shrink-0 text-[#e0cbba] text-[11px] w-full" data-node-id="5:2922" data-name="Footer details">
            <p className="font-['Inter:Regular'] font-normal relative shrink-0 whitespace-nowrap" data-node-id="5:2923">{`© 2026 Hearth & Thyme`}</p>
            <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 whitespace-pre" data-node-id="5:2924">{`◎   Pinterest   ·   Instagram`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}