// LEGACY REFERENCE — not part of the new system
// This controller was replaced by:
//   BFF: bff/app/routers/accounts.py
//   SPA: spa/src/app/features/accounts/

using System.Web.Mvc;
using LedgerBook.Models;
using LedgerBook.Services;

namespace LedgerBook.Controllers
{
    public class AccountsController : Controller
    {
        private readonly IAccountService _accountService;

        public AccountsController(IAccountService accountService)
        {
            _accountService = accountService;
        }

        // GET: /Accounts/Index
        // Problem: data shape is coupled to this view; can't reuse for a different client
        public ActionResult Index()
        {
            var accounts = _accountService.GetAll();

            // ViewBag is untyped — no compile-time safety
            ViewBag.Accounts = accounts;
            ViewBag.TotalAssets = accounts
                .Where(a => a.Type == AccountType.Asset)
                .Sum(a => a.Balance);

            return View();
        }

        // GET: /Accounts/Create
        public ActionResult Create()
        {
            ViewBag.AccountTypes = Enum.GetNames(typeof(AccountType));
            return View(new AccountViewModel());
        }

        // POST: /Accounts/Create
        // Problem: full-page reload on submit; no inline validation feedback
        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Create(AccountViewModel model)
        {
            if (!ModelState.IsValid)
            {
                ViewBag.AccountTypes = Enum.GetNames(typeof(AccountType));
                return View(model);   // re-render the whole page with errors
            }

            _accountService.Create(model);
            TempData["SuccessMessage"] = "Account created.";
            return RedirectToAction("Index");   // full page reload
        }
    }

    // ViewModel — compare with Pydantic DTO in bff/app/models/account.py
    public class AccountViewModel
    {
        public string Id { get; set; }

        [Required, StringLength(10)]
        public string Code { get; set; }

        [Required, StringLength(100)]
        public string Name { get; set; }

        public AccountType Type { get; set; }

        public decimal Balance { get; set; }

        public bool IsActive { get; set; } = true;
    }

    public enum AccountType { Asset, Liability, Equity, Revenue, Expense }
}
