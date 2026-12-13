const assetPathPrefix = "./assets";
const imgThymeSprig = `${assetPathPrefix}/3f08a3085934ffe1.svg`;
const imgPhotographyHero = `${assetPathPrefix}/e00a24a9f00867db.png`;
const imgPhotographyCake = `${assetPathPrefix}/b031b61cbfb98318.png`;
const imgPhotographyOrzo = `${assetPathPrefix}/d05c168642ce9683.png`;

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

type StatusModerationProps = {
  className?: string;
  label?: string;
};

function StatusModeration({ className, label = "MODERATION" }: StatusModerationProps) {
  return (
    <div className={className || "bg-[#f6e9d0] content-stretch flex items-center p-[8px] relative rounded-[10px]"} data-node-id="4:307" data-name="Status / MODERATION">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#77511d] text-[13px] whitespace-nowrap" data-node-id="4:308">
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

function NavigationBrand({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex items-center relative rounded-[10px]"} data-node-id="4:320" data-name="Navigation / Brand">
      <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="4:321" data-name="Brand">
        <div className="relative shrink-0 size-[28px]" data-node-id="4:322" data-name="Thyme sprig">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgThymeSprig} />
        </div>
        <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[22px] whitespace-nowrap" data-node-id="4:325">{`Hearth & Thyme`}</p>
      </div>
    </div>
  );
}

export default function Admin1440() {
  return (
    <div className="bg-[#f8f3eb] content-stretch flex flex-col items-start relative size-full" data-node-id="5:3029" data-name="Admin / 1440">
      <div className="bg-[#fffcf7] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="5:3030" data-name="Header">
        <div className="border-[#e5d8c8] border-b border-solid content-stretch flex flex-col items-start overflow-clip px-[96px] py-[17px] relative shrink-0 w-full" data-node-id="5:3031" data-name="Site navigation">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="5:3032" data-name="Navigation bar">
            <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:3033" data-name="→Home">
              <NavigationBrand className="content-stretch flex items-center relative rounded-[10px] shrink-0" />
            </button>
            <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0" data-node-id="5:3035" data-name="Account controls">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[10px] whitespace-nowrap" data-node-id="5:3036">
                SENIOR
              </p>
              <a className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:3037" data-name="→Home">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[13px] text-left whitespace-nowrap" data-node-id="5:3038">
                  Log out
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[48px] pt-[36px] px-[96px] relative shrink-0 w-full" data-node-id="5:3039" data-name="Main">
        <div className="content-stretch flex gap-[18px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:3040" data-name="Moderation workspace">
          <div className="bg-[#efe5d8] content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[12px] relative rounded-[12px] shrink-0 w-[224px]" data-node-id="5:3041" data-name="Moderation sidebar">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-full not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-[min-content]" data-node-id="5:3042">
              WORKSPACE
            </p>
            <p className="[word-break:break-word] font-['Playfair_Display:Regular'] font-normal leading-[1.1] min-w-full relative shrink-0 text-[#3d3027] text-[24px] w-[min-content]" data-node-id="5:3043">
              Moderation
            </p>
            <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:3044" data-name="Divider" />
            <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:3045" data-name="→Admin">
              <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Dashboard" />
            </button>
            <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:3047" data-name="→@Pending approvals">
              <ButtonPrimary className="bg-[#704a34] content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Pending Approvals" />
            </button>
            <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:3049" data-name="→@Admin published">
              <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Published Recipes" />
            </button>
            <a className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0" data-node-id="5:3051" data-name="→@Logout">
              <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="Log out" />
            </a>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[15px] items-start min-w-px overflow-clip relative" data-node-id="5:3053" data-name="Moderation content">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:3054" data-name="Page introduction">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-full whitespace-pre-wrap" data-node-id="5:3055">{`SENIOR WORKSPACE  /  RECIPE MODERATION`}</p>
              <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[49px] w-full" data-node-id="5:3056">
                Approval dashboard
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[15px] w-full" data-node-id="5:3057">
                Review community submissions and publish recipes when they’re ready.
              </p>
            </div>
            <div className="[word-break:break-word] content-start flex flex-wrap gap-[9px] items-start overflow-clip relative shrink-0 w-full" data-node-id="5:3058" data-name="Overview metrics">
              <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[11px] relative rounded-[11px] shrink-0 w-[244px]" data-node-id="5:3059" data-name="Total recipes">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-full" data-node-id="5:3060">
                  01
                </p>
                <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[33px] w-full" data-node-id="5:3061">
                  48
                </p>
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[12px] w-full" data-node-id="5:3062">
                  Total recipes
                </p>
              </div>
              <div className="bg-[#f6e9d0] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[11px] relative rounded-[11px] shrink-0 w-[244px]" data-node-id="5:3063" data-name="Pending approval">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-full" data-node-id="5:3064">
                  02
                </p>
                <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[33px] w-full" data-node-id="5:3065">
                  3
                </p>
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[12px] w-full" data-node-id="5:3066">
                  Pending approval
                </p>
              </div>
              <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[11px] relative rounded-[11px] shrink-0 w-[244px]" data-node-id="5:3067" data-name="Published recipes">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-full" data-node-id="5:3068">
                  03
                </p>
                <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[33px] w-full" data-node-id="5:3069">
                  43
                </p>
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[12px] w-full" data-node-id="5:3070">
                  Published recipes
                </p>
              </div>
              <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[4px] items-start overflow-clip p-[11px] relative rounded-[11px] shrink-0 w-[244px]" data-node-id="5:3071" data-name="Rejected recipes">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-full" data-node-id="5:3072">
                  04
                </p>
                <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[33px] w-full" data-node-id="5:3073">
                  2
                </p>
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[12px] w-full" data-node-id="5:3074">
                  Rejected recipes
                </p>
              </div>
            </div>
            <div className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[18px] relative rounded-[14px] shrink-0 w-full" data-node-id="5:3075" data-name="Pending approvals table">
              <div className="content-stretch flex gap-[9px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:3076" data-name="Queue heading">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px pb-[3px] relative" data-node-id="5:3077" data-name="Queue title">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-full" data-node-id="5:3078">
                    REVIEW QUEUE
                  </p>
                  <p className="font-['Playfair_Display:Regular'] font-normal leading-[1.1] relative shrink-0 text-[#3d3027] text-[28px] w-full" data-node-id="5:3079">
                    Pending approvals
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="5:3080" data-name="MODERATION">
                  <StatusModeration className="bg-[#f6e9d0] content-stretch flex items-center p-[8px] relative rounded-[10px] shrink-0" />
                </div>
              </div>
              <div className="[word-break:break-word] bg-[#efe5d8] content-stretch flex font-['Inter:Semi_Bold'] font-semibold gap-[8px] items-center leading-[1.45] not-italic overflow-clip p-[9px] relative rounded-[7px] shrink-0 text-[#6d584b] text-[11px] w-full" data-node-id="5:3082" data-name="Table labels">
                <p className="flex-[1_0_0] min-w-px relative" data-node-id="5:3083">
                  Recipe
                </p>
                <p className="relative shrink-0 w-[154px]" data-node-id="5:3084">
                  Author
                </p>
                <p className="relative shrink-0 w-[98px]" data-node-id="5:3085">
                  Submitted
                </p>
                <p className="relative shrink-0 w-[110px]" data-node-id="5:3086">
                  Status
                </p>
                <p className="relative shrink-0 w-[112px]" data-node-id="5:3087">
                  Action
                </p>
              </div>
              <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:3088" data-name="Divider" />
              <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:3089" data-name="Submission 1">
                <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-w-px overflow-clip relative" data-node-id="5:3090" data-name="Submitted recipe">
                  <div className="h-[38px] relative rounded-[6px] shrink-0 w-[45px]" data-node-id="5:3091" data-name="Photography / hero">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgPhotographyHero} />
                  </div>
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:3092">{`Lemon & Thyme Roasted Salmon`}</p>
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[11px] w-[154px]" data-node-id="5:3093">
                  elise@example.com
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[11px] w-[98px]" data-node-id="5:3094">
                  12 Dec 2026
                </p>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[110px]" data-node-id="5:3095" data-name="MODERATION">
                  <StatusModeration className="bg-[#f6e9d0] content-stretch flex items-center p-[8px] relative rounded-[10px] shrink-0" />
                </div>
                <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0 w-[112px]" data-node-id="5:3097" data-name="→Admin review">
                  <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="View details" />
                </button>
              </div>
              <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:3099" data-name="Divider" />
              <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:3100" data-name="Submission 2">
                <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-w-px overflow-clip relative" data-node-id="5:3101" data-name="Submitted recipe">
                  <div className="h-[38px] relative rounded-[6px] shrink-0 w-[45px]" data-node-id="5:3102" data-name="Photography / cake">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgPhotographyCake} />
                  </div>
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:3103">
                    Brown Butter Pear Loaf
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[11px] w-[154px]" data-node-id="5:3104">
                  mia@example.com
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[11px] w-[98px]" data-node-id="5:3105">
                  11 Dec 2026
                </p>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[110px]" data-node-id="5:3106" data-name="MODERATION">
                  <StatusModeration className="bg-[#f6e9d0] content-stretch flex items-center p-[8px] relative rounded-[10px] shrink-0" />
                </div>
                <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0 w-[112px]" data-node-id="5:3108" data-name="→@Review cake">
                  <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="View details" />
                </button>
              </div>
              <div className="bg-[#e5d8c8] h-px relative shrink-0 w-full" data-node-id="5:3110" data-name="Divider" />
              <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="5:3111" data-name="Submission 3">
                <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center min-w-px overflow-clip relative" data-node-id="5:3112" data-name="Submitted recipe">
                  <div className="h-[38px] relative rounded-[6px] shrink-0 w-[45px]" data-node-id="5:3113" data-name="Photography / orzo">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgPhotographyOrzo} />
                  </div>
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-px not-italic relative text-[#3d3027] text-[13px]" data-node-id="5:3114">{`Lemon Chicken & Orzo`}</p>
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[11px] w-[154px]" data-node-id="5:3115">
                  nora@example.com
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[#6d584b] text-[11px] w-[98px]" data-node-id="5:3116">
                  10 Dec 2026
                </p>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[110px]" data-node-id="5:3117" data-name="MODERATION">
                  <StatusModeration className="bg-[#f6e9d0] content-stretch flex items-center p-[8px] relative rounded-[10px] shrink-0" />
                </div>
                <button className="content-stretch cursor-pointer flex items-center overflow-clip relative shrink-0 w-[112px]" data-node-id="5:3119" data-name="→@Review orzo">
                  <ButtonOutline className="bg-[#fffcf7] border border-[#e5d8c8] border-solid content-stretch flex items-center px-[16px] py-[12px] relative rounded-[10px] shrink-0" label="View details" />
                </button>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[#704a34] text-[10px] tracking-[1.4px] w-full whitespace-pre-wrap" data-node-id="5:3121">{`DEMO QUEUE  /  RECIPE LISTING AND COUNTS USE SAMPLE DATA`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}