<template>
  <div class="app-container">
    <div class="search-container">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
        <el-form-item label="企业名称" prop="bomId" class="!w-[200px]">
          <el-input
            v-model="queryParams.companyName"
            placeholder="请输入企业名称"
            clearable
            style="width: 180px"
            @keyup.enter="handleQuery"
          />
        </el-form-item>

        <el-form-item label="联系人" class="!w-[200px]" prop="bomCode">
          <el-input
            v-model="queryParams.companyPerson"
            placeholder="请输入联系人"
            clearable
            style="width: 180px"
            @keyup.enter="handleQuery"
          />
        </el-form-item>

        <el-form-item label="电话" class="!w-[200px]" prop="bomName">
          <el-input
            v-model="queryParams.phone"
            placeholder="请输入电话"
            clearable
            style="width: 180px"
            @keyup.enter="handleQuery"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleQuery">
            <i-ep-search />
            搜索
          </el-button>
          <el-button @click="handleResetQuery">
            <i-ep-refresh />
            重置
          </el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-card shadow="never" class="table-container">
      <template #header>
        <el-button type="primary" @click="addbtn">添加</el-button>
        <el-button
          type="primary"
          :disabled="ids.length === 0"
          @click="handleDelete()"
        >
          批量删除
        </el-button>
        <el-button
          type="primary"
          :disabled="ids.length === 0"
          @click="handlePdf()"
        >
          下载pdf
        </el-button>
      </template>
      <el-table
        ref="dataTableRef"
        v-loading="loading"
        :data="roleList"
        highlight-current-row
        border
        show-overflow-tooltip
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" align="center" />
        <el-table-column label="序号" type="index" align="center" width="60" />
        <el-table-column label="企业名称" prop="companyName" width="150" />
        <el-table-column label="联系人" prop="companyPerson" width="150" />
        <el-table-column label="电话" prop="phone" width="150" />
        <el-table-column label="职务" prop="position" width="150" />
        <el-table-column label="电子邮箱" prop="email" width="150" />
        <el-table-column label="报名车型" prop="carName" width="150" />
        <el-table-column label="上市时间" width="200">
          <template #default="scope">
            {{ scope.row.marketTime.substring(0, 10) }}
          </template>
        </el-table-column>
        <el-table-column label="地址" prop="address" width="300" />
        <el-table-column fixed="right" label="操作" width="130">
          <template #default="scope">
            <el-button
              type="primary"
              size="small"
              link
              @click="toDetail(scope.row.id)"
            >
              编辑
            </el-button>

            <el-button
              type="danger"
              size="small"
              link
              @click="handleDelete(scope.row.id)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <pagination
        v-if="total > 0"
        v-model:total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        @pagination="handleQuery"
      />
    </el-card>
    <!-- 添加弹框 -->
    <el-dialog v-model="dialog.visible" :title="dialog.title" width="1000px">
      <el-form
        :inline="true"
        ref="ruleFormRef"
        style="width: 100%"
        :model="ruleForm"
        :rules="rules"
        label-width="280"
        class="demo-ruleForm"
        :size="formSize"
        status-icon
      >
        <div class="bmb">
          <table cellspacing="0" style="width: 80%; margin: auto">
            <tbody>
              <tr>
                <td colspan="5" class="t-a-c">
                  <strong>中国十佳车身评选申报表</strong>
                </td>
              </tr>
              <tr>
                <td class="title">企业名称</td>
                <td colspan="2">
                  <el-form-item
                    label=""
                    prop="companyName"
                    style="width: 100%; margin-right: 0"
                  >
                    <el-input
                      v-model="ruleForm.companyName"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td class="title">联系人</td>
                <td>
                  <el-form-item
                    label=""
                    prop="companyPerson"
                    style="width: 100%; margin-right: 0"
                  >
                    <el-input
                      v-model="ruleForm.companyPerson"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td class="title">职务</td>
                <td>
                  <el-form-item
                    label=""
                    prop="position"
                    style="width: 100%; margin-right: 0"
                  >
                    <el-input v-model="ruleForm.position" style="width: 100%" />
                  </el-form-item>
                </td>
                <td class="title">电话</td>
                <td colspan="2">
                  <el-form-item
                    label=""
                    prop="phone"
                    style="width: 100%; margin-right: 0"
                  >
                    <el-input v-model="ruleForm.phone" style="width: 100%" />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td class="title">电子邮箱</td>
                <td colspan="4">
                  <el-form-item
                    label=""
                    prop="email"
                    style="width: 100%; margin-right: 0"
                  >
                    <el-input v-model="ruleForm.email" style="width: 100%" />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td class="title">地址</td>
                <td colspan="4">
                  <el-form-item
                    label=""
                    prop="address"
                    style="width: 100%; margin-right: 0"
                  >
                    <el-input v-model="ruleForm.address" style="width: 100%" />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td class="title">报名车型</td>
                <td colspan="2">
                  <el-form-item
                    label=""
                    prop="carName"
                    style="width: 100%; margin-right: 0"
                  >
                    <el-input v-model="ruleForm.carName" style="width: 100%" />
                  </el-form-item>
                </td>
                <td class="title">上市时间</td>
                <td>
                  <el-form-item
                    label=""
                    prop="marketTime"
                    style="width: 100%; margin-right: 0"
                  >
                    <el-date-picker
                      format="YYYY-MM-DD HH:mm:ss"
                      value-format="YYYY-MM-DD HH:mm:ss"
                      v-model="ruleForm.marketTime"
                      type="datetime"
                      style="width: 100%"
                      placeholder="选择日期时间"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td colspan="5" class="t-a-c grey-bg">（一）车型简介</td>
              </tr>
              <tr>
                <td colspan="5">
                  <el-form-item
                    label=""
                    prop="carIntroduc"
                    style="width: 100%; margin-right: 0"
                  >
                    <el-input
                      v-model="ruleForm.carIntroduc"
                      style="width: 100%"
                      :rows="5"
                      type="textarea"
                      placeholder="（主要介绍车型的企业战略定义、开发目标和车型规划、车型平台架构、新型设计亮点、关键设计思路、方法、碰撞测试结果等）"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td colspan="5" class="t-a-c grey-bg">（二）白车身简介</td>
              </tr>
              <tr>
                <td rowspan="9">白车身基本信息</td>
                <td>长宽高</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="carLength"
                      style="width: 45%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.carLength"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">mm ×</span>
                    <el-form-item
                      label=""
                      prop="carIntroduc"
                      style="width: 45%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.carWidth"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">mm ×</span>
                    <el-form-item
                      label=""
                      prop="carHeight"
                      style="width: 45%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.carHeight"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                  </div>
                </td>
              </tr>
              <tr>
                <td>前轮距-后轮距</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="frontWheelbase"
                      style="width: 45%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.frontWheelbase"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">mm</span>
                    <el-form-item
                      label=""
                      prop="rearWheelbase"
                      style="width: 45%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.rearWheelbase"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                  </div>
                </td>
              </tr>
              <tr>
                <td>轴距</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="wheelbase"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.wheelbase"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">mm</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>投影面积</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="projectedArea"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.projectedArea"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">㎡</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>静扭转刚度（带电池包/不带电池包）</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="jmzgdDdc"
                      style="width: 45%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.jmzgdDdc"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">kNm/° /</span>
                    <el-form-item
                      label=""
                      prop="jmzgdBddc"
                      style="width: 45%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.jmzgdBddc"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">kNm/°</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>静弯曲刚度（带电池包/不带电池包）</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="jwqgdDdc"
                      style="width: 45%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.jwqgdDdc"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">kN/mm /</span>
                    <el-form-item
                      label=""
                      prop="jwqgdBddc"
                      style="width: 45%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.jwqgdBddc"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">kN/mm</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>一阶模态</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="jwqgdBddc"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.yjmt"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">Hz</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>二阶模态</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="ejmt"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.ejmt"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">Hz</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>轻量化系数</td>
                <td colspan="3">
                  <el-form-item
                    label=""
                    prop="qlhxs"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.qlhxs"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td rowspan="2">电池框架信息</td>
                <td>长宽高</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="batteryLength"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.batteryLength"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">mm</span>
                    <el-form-item
                      label=""
                      prop="batteryWidth"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.batteryWidth"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">mm</span>
                    <el-form-item
                      label=""
                      prop="batteryHeight"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.batteryHeight"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">mm</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>重量（不包括电池模块，包括固定件和紧固件）</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="batteryWeight"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.batteryWeight"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">kg</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td rowspan="14">重量及图片信息</td>
                <td>总重量（包含四门两盖）</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="totalWeightHsm"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.totalWeightHsm"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">kg</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>总重量（不包含四门两盖）</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="totalWeightBhsm"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.totalWeightBhsm"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">kg</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>前门总成</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="qmzc"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.qmzc"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">kg</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>后门总成</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="hmzc"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.hmzc"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">kg</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>前盖总成</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="qgzc"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.qgzc"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">kg</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>尾门总成</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="wmzc"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.wmzc"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">kg</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>翼子板总成</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="yzbzc"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.yzbzc"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">kg</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>机舱总成</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="jczc"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.jczc"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">kg</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>前地板总成</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="qdbzc"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.qdbzc"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">kg</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>后地板总成</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="hdbzc"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.hdbzc"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">kg</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>顶盖总成</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="dgzc"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.dgzc"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">kg</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>侧围总成</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="cwzc"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.cwzc"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">kg</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>后围总成</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="hwzc"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.hwzc"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">kg</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>铰链及紧固件等</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="jljgj"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.jljgj"
                        :step="0.0001"
                        :precision="4"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">kg</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>图片材料url</td>
                <td colspan="4">
                  <el-form-item
                    label=""
                    prop="imgUrl"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input v-model="ruleForm.imgUrl" />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td colspan="5" class="grey-bg">（三）材料信息（重量占比%）</td>
              </tr>
              <tr>
                <td colspan="2">材料</td>
                <td>RGB代码</td>
                <td>车身结构</td>
                <td>覆盖件</td>
              </tr>
              <tr>
                <td rowspan="7">钢</td>
                <td>低强度钢</td>
                <td style="background-color: #99ccff">R153、G204、B255</td>
                <td>
                  <el-form-item
                    label=""
                    prop="dqdgCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.dqdgCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="dqdgFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.dqdgFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td>高强度钢（HSS）</td>
                <td style="background-color: #3366ff">R051、G102、B255</td>
                <td>
                  <el-form-item
                    label=""
                    prop="gqdgCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.gqdgCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="gqdgFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.gqdgFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td>先进高强钢（AHSS）</td>
                <td style="background-color: #ff99cc">R255、G153、B204</td>
                <td>
                  <el-form-item
                    label=""
                    prop="xjgqgCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.xjgqgCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="xjgqgFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.xjgqgFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td>奥氏体不锈钢</td>
                <td style="background-color: #333399">R051、G051、B153</td>
                <td>
                  <el-form-item
                    label=""
                    prop="astbxgCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.astbxgCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="astbxgFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.astbxgFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td>超高强度钢（UHSS）</td>
                <td style="background-color: #cc99ff">R204、G153、B255</td>
                <td>
                  <el-form-item
                    label=""
                    prop="cgqdgCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.cgqdgCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="cgqdgFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.cgqdgFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td>冲压硬化钢（PHS）</td>
                <td style="background-color: #800080">R128、G000、B128</td>
                <td>
                  <el-form-item
                    label=""
                    prop="cyyhgCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.cyyhgCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="cyyhgFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.cyyhgFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td colspan="2">合计</td>
                <td>
                  <el-form-item
                    label=""
                    prop="ghjCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.ghjCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="ghjcFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.ghjcFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td rowspan="8">铝</td>
                <td>7系铝板</td>
                <td style="background-color: #33cc99">R051、G204、B153</td>
                <td>
                  <el-form-item
                    label=""
                    prop="qxlbCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.qxlbCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="qxlbFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.qxlbFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td>6系铝板</td>
                <td style="background-color: #00ff00">R000、G255、B000</td>
                <td>
                  <el-form-item
                    label=""
                    prop="lxlbCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.lxlbCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="lxlbFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.lxlbFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td>5系铝板</td>
                <td style="background-color: #ccffcc">R204、G255、B204</td>
                <td>
                  <el-form-item
                    label=""
                    prop="wxlbCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.wxlbCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="wxlbFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.wxlbFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td>7系铝型材</td>
                <td style="background-color: #99cc00">R153、G204、B000</td>
                <td>
                  <el-form-item
                    label=""
                    prop="qxlxcCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.qxlxcCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="qxlxcFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.qxlxcFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td>6系铝挤压件</td>
                <td style="background-color: #dcff99">R220、G255、B153</td>
                <td>
                  <el-form-item
                    label=""
                    prop="lxjyjCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.lxjyjCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="lxjyjFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.lxjyjFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td>高压铸铝件</td>
                <td style="background-color: #339966">R051、G153、B102</td>
                <td>
                  <el-form-item
                    label=""
                    prop="gyzljCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.gyzljCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="gyzljFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.gyzljFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td>低压铸铝件</td>
                <td style="background-color: #287850">R040、G120、B080</td>
                <td>
                  <el-form-item
                    label=""
                    prop="dyzljCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.dyzljCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="dyzljFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.dyzljFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td colspan="2">合计</td>
                <td>
                  <el-form-item
                    label=""
                    prop="lhjCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.lhjCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="lhjFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.lhjFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td colspan="2">镁合金</td>
                <td style="background-color: #ffff00">R255、G255、B000</td>
                <td>
                  <el-form-item
                    label=""
                    prop="mhjCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.mhjCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="mhjFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.mhjFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td rowspan="5">非金属</td>
                <td>纤维增强塑料</td>
                <td style="background-color: #ff0000">R255、G000、B000</td>
                <td>
                  <el-form-item
                    label=""
                    prop="xwzqslCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.xwzqslCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="xwzqslFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.xwzqslFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td>硬塑料，包括SMC</td>
                <td style="background-color: #ff9900">R255、G153、B000</td>
                <td>
                  <el-form-item
                    label=""
                    prop="yslCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.yslCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="yslFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.yslFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td>热塑性塑料</td>
                <td style="background-color: #993300">R153、G051、B000</td>
                <td>
                  <el-form-item
                    label=""
                    prop="rsxslCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.rsxslCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="rsxslFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.rsxslFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td>弹性体</td>
                <td style="background-color: #ffcccc">R255、G204、B204</td>
                <td>
                  <el-form-item
                    label=""
                    prop="txtCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.txtCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="txtFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.txtFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td colspan="2">合计</td>
                <td>
                  <el-form-item
                    label=""
                    prop="fjsCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.fjsCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="fjsFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.fjsFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td colspan="2">其他材料</td>
                <td style="background-color: #c0c0c0">R192、G192、B192</td>
                <td>
                  <el-form-item
                    label=""
                    prop="qtclCsjg"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.qtclCsjg"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
                <td>
                  <el-form-item
                    label=""
                    prop="qtclFgj"
                    style="width: 100%; margin-right: 0; margin-bottom: 0"
                  >
                    <el-input-number
                      v-model="ruleForm.qtclFgj"
                      :step="0.0001"
                      :precision="4"
                      step-strictly
                      :min="0"
                      style="width: 100%"
                    />
                  </el-form-item>
                </td>
              </tr>
              <tr>
                <td colspan="3" style="padding: 5px">
                  <div class="t-a-c">材料总计</div>
                  <div class="d-f">
                    <div class="link-span">注：</div>
                    <div>1、车身包含车身结构和覆盖件，材料总计100%</div>
                  </div>
                  <div class="d-f">
                    <div class="link-span"></div>
                    <div>2、车身结构，材料总计100%</div>
                  </div>
                  <div class="d-f">
                    <div class="link-span"></div>
                    <div>3、四门两盖翼子板等覆盖件，材料总计100%</div>
                  </div>
                  <div class="d-f">
                    <div class="link-span"></div>
                    <div>4、钢材料分类标准</div>
                  </div>
                  <div class="d-f">
                    <div class="link-span"></div>
                    <div>
                      <table cellspacing="0">
                        <tr>
                          <td>低强度钢</td>
                          <td>抗拉强度＜340MPa</td>
                        </tr>
                        <tr>
                          <td>高强度钢（HSS）</td>
                          <td>340MPa≤抗拉强度＜780MPa</td>
                        </tr>
                        <tr>
                          <td>超高强度钢（UHSS）</td>
                          <td>抗拉强度≥780MPa</td>
                        </tr>
                      </table>
                    </div>
                  </div>
                </td>
                <td>100%</td>
                <td>100%</td>
              </tr>
              <tr>
                <td colspan="5" class="grey-bg">（四）连接信息</td>
              </tr>
              <tr>
                <td>一级分类</td>
                <td colspan="2">二级分类</td>
                <td colspan="2">数量</td>
              </tr>
              <tr>
                <td rowspan="18">焊接</td>
                <td colspan="2">钢点焊</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="ghd"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.ghd"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">铝点焊</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="lhd"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.lhd"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">钢螺柱焊</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="glzh"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.glzh"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">铝螺柱焊</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="llzh"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.llzh"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">板材间凸焊（个）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="bcjth"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.bcjth"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">板材-标准件凸焊（个）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="bzjth"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.bzjth"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">摩擦搅拌焊（个）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="mcjbhmcjbh"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.mcjbhmcjbh"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">摩擦元件焊（个）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="mcyjh"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.mcyjh"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">钢MAG焊（mm）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="gmagh"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.gmagh"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">铝MIG/TIG焊（mm）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="lmigh"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.lmigh"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">CMT（mm）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="cmt"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.cmt"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">MIG钎焊（mm）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="migqh"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.migqh"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">钢传统激光焊（mm）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="gctjgh"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.gctjgh"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">铝传统激光焊（mm）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="lctjgh"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.lctjgh"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">钢长距离激光焊（mm）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="gcjljgh"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.gcjljgh"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">铝长距离激光焊（mm）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="lcjljgh"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.lcjljgh"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">钢激光钎焊（mm）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="gjgqh"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.gjgqh"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">拌搅摩擦焊（mm）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="jbmch"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.jbmch"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td rowspan="12">机械连接</td>
                <td rowspan="6">铆接</td>
                <td>SPR（个）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="spr"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.spr"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>冲铆（个）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="cm"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.cm"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>控制冲铆（个）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="kzcm"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.kzcm"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>抽芯拉铆（个）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="cxlm"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.cxlm"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>拉铆螺母或螺栓（个）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="lmlm"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.lmlm"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>盲孔铆（个）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="mkm"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.mkm"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>压力连接（个）</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="yllj"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.yllj"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>包边（mm）</td>
                <td colspan="3">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="bb"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.bb"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td rowspan="4">螺接</td>
                <td>螺接（个）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="lj"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.lj"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>嵌入螺接（个）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="qrlj"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.qrlj"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>粘钉（个）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="zd"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.zd"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td>流钻螺丝（个）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="lzls"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.lzls"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(个)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td rowspan="5">胶接</td>
                <td colspan="2">结构胶（mm）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="jgj"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.jgj"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(mm)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">膨胀胶（mm）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="pzj"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.pzj"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(mm)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">折边胶（mm）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="cbj"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.cbj"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">(mm)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">间隙密封胶（mm）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="jxmfj"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.jxmfj"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(mm)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2">胶接总数（mm）</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="jzzs"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.jzzs"
                        :step="1"
                        step-strictly
                        :min="0"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">(mm)</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="5" class="grey-bg">（五）生产理念</td>
              </tr>
              <tr>
                <td colspan="3">
                  工艺稳定性/可用性（%）=车身车间的总正常运行时间
                </td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="kyx"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.kyx"
                        :step="0.0001"
                        step-strictly
                        :min="0"
                        :precision="4"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">%</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="3">机械化程度（%）=自动化工作内容/总工作内容</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="jxhcd"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.jxhcd"
                        :step="0.0001"
                        step-strictly
                        :min="0"
                        :precision="4"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">%</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="3">车身生产周期</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="sczq"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.sczq"
                        :step="0.0001"
                        step-strictly
                        :min="0"
                        :precision="4"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">分钟</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="3">车身生产节拍</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="scjp"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.scjp"
                        :step="0.0001"
                        step-strictly
                        :min="0"
                        :precision="4"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">JPH</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="3">材料利用率</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="cllyl"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.cllyl"
                        :step="0.0001"
                        step-strictly
                        :min="0"
                        :precision="4"
                        style="width: 100%"
                      />
                    </el-form-item>

                    <span class="link-span">%</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="3">车身零件数量</td>
                <td colspan="2">
                  <div class="d-f">
                    <el-form-item
                      label=""
                      prop="ljzs"
                      style="width: 100%; margin-right: 0; margin-bottom: 0"
                    >
                      <el-input-number
                        v-model="ruleForm.ljzs"
                        :step="0.0001"
                        step-strictly
                        :min="0"
                        :precision="4"
                        style="width: 100%"
                      />
                    </el-form-item>
                    <span class="link-span">个</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="5" class="grey-bg">（六）低碳策略</td>
              </tr>
              <tr>
                <td colspan="5">
                  <el-form-item label="" prop="dtcl" style="width: 100%">
                    <el-input
                      v-model="ruleForm.dtcl"
                      style="width: 100%"
                      :rows="5"
                      type="textarea"
                      placeholder="（主要包括在设计、选材、工艺、生产、使用生命周期内等低碳措施）"
                    />
                  </el-form-item>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <el-form-item style="width: 100%">
          <div class="btncss">
            <el-button @click="dialog.visible = false">取消</el-button>
            <el-button type="primary" @click="submitForm(ruleFormRef, 1)">
              保存
            </el-button>
          </div>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import WangEditor from "@/components/WangEditor/index.vue";
import RoleAPI, { PageQuery, RuleForm } from "./components/index";
import { reactive, ref } from "vue";
import type {
  ComponentSize,
  FormInstance,
  FormRules,
  UploadProps,
  UploadUserFile,
} from "element-plus";
/* 文件上传 */
/* 文件上传 */
import { ElMessage, ElMessageBox } from "element-plus";
import { isValidChineseIDLastChar, isValidPhone } from "@/utils/utils";
import FileAPI from "@/api/file";

const wangEditorKey = ref(0);
const wangEditorKey1 = ref(0);
const actionUrl = `${
  import.meta.env.VITE_APP_BASE_IMPORT_HTTP
}/sh/jb/fileImport`;
const formSize = ref<ComponentSize>("default");
const ruleFormRef = ref<FormInstance>();
const ruleFormBH = ref<any>({
  ids: [],

  rejection: "",
  status: 2,
});
const ruleForm = ref<RuleForm | any>({
  id: "",
  companyName: "",
  companyPerson: "",
  position: "",
  phone: "",
  email: "",
  address: "",
  carName: "",
  marketTime: "",
  carIntroduc: "",
  carLength: "",
  carWidth: "",
  carHeight: "",
  frontWheelbase: "",
  rearWheelbase: "",
  wheelbase: "",
  projectedArea: "",
  jmzgdDdc: "",
  /**
   * 静扭转刚度不带电池包
   */
  jmzgdBddc: "",

  /**
   * 静弯曲刚度带电池包
   */
  jwqgdDdc: "",

  /**
   * 静弯曲刚度不带电池包
   */
  jwqgdBddc: "",

  /**
   * 一阶模态
   */
  yjmt: "",

  /**
   * 二阶模态
   */
  ejmt: "",

  /**
   * 轻量化系数
   */
  qlhxs: "",

  /**
   * 电池框架长
   */
  batteryLength: "",

  /**
   * 电池框架宽
   */
  batteryWidth: "",

  /**
   * 电池框架高
   */
  batteryHeight: "",

  /**
   * 电池框架重量
   */
  batteryWeight: "",

  /**
   * 总重量（包含四门两盖）
   */
  totalWeightHsm: "",

  /**
   * 总重量（不包含四门两盖）
   */
  totalWeightBhsm: "",

  /**
   * 前门总成
   */
  qmzc: "",

  /**
   * 后门总成
   */
  hmzc: "",

  /**
   * 前盖总成
   */
  qgzc: "",

  /**
   * 尾门总成
   */
  wmzc: "",

  /**
   * 翼子板总成
   */
  yzbzc: "",

  /**
   * 机舱总成
   */
  jczc: "",

  /**
   * 前地板总成
   */
  qdbzc: "",

  /**
   * 后地板总成
   */
  hdbzc: "",

  /**
   * 顶盖总成
   */
  dgzc: "",

  /**
   * 侧围总成
   */
  cwzc: "",

  /**
   * 后围总成
   */
  hwzc: "",

  /**
   * 铰链及紧固件等
   */
  jljgj: "",

  /**
   * 图片材料url
   */
  imgUrl: "",

  /**
   * 低强度钢车身结构占比
   */
  dqdgCsjg: "",

  /**
   * 高强度钢（HSS）车身结构占比
   */
  gqdgCsjg: "",

  /**
   * 先进高强钢（AHSS）车身结构占比
   */
  xjgqgCsjg: "",

  /**
   * 奥氏体不锈钢车身结构占比
   */
  astbxgCsjg: "",

  /**
   * 超高强度钢（UHSS）车身结构占比
   */
  cgqdgCsjg: "",

  /**
   * 冲压硬化钢（PHS）车身结构占比
   */
  cyyhgCsjg: "",

  /**
   * 钢合计车身结构占比
   */
  ghjCsjg: "",

  /**
   * 低强度钢覆盖件占比
   */
  dqdgFgj: "",

  /**
   * 高强度钢（HSS）覆盖件占
   */
  gqdgFgj: "",

  /**
   * 先进高强钢（AHSS）覆盖件占比
   */
  xjgqgFgj: "",

  /**
   * 奥氏体不锈钢覆盖件占比
   */
  astbxgFgj: "",

  /**
   * 超高强度钢（UHSS）覆盖件占比
   */
  cgqdgFgj: "",

  /**
   * 冲压硬化钢（PHS）覆盖件占比
   */
  cyyhgFgj: "",

  /**
   * 钢合计覆盖件占比
   */
  ghjcFgj: "",

  /**
   * 7系铝板车身结构占比
   */
  qxlbCsjg: "",

  /**
   * 6系铝板车身结构占比
   */
  lxlbCsjg: "",

  /**
   * 5系铝板车身结构占比
   */
  wxlbCsjg: "",

  /**
   * 7系铝型材车身结构占比
   */
  qxlxcCsjg: "",

  /**
   * 6系铝挤压件车身结构占比
   */
  lxjyjCsjg: "",

  /**
   * 高压铸铝件车身结构占比
   */
  gyzljCsjg: "",

  /**
   * 低压铸铝件车身结构占比
   */
  dyzljCsjg: "",

  /**
   * 铝合计车身结构占比
   */
  lhjCsjg: "",

  /**
   * 7系铝板覆盖件占比
   */
  qxlbFgj: "",

  /**
   * 6系铝板覆盖件占比
   */
  lxlbFgj: "",

  /**
   * 5系铝板覆盖件占比
   */
  wxlbFgj: "",

  /**
   * 7系铝型材覆盖件占比
   */
  qxlxcFgj: "",

  /**
   * 6系铝挤压件覆盖件占比
   */
  lxjyjFgj: "",

  /**
   * 高压铸铝件覆盖件占比
   */
  gyzljFgj: "",

  /**
   * 低压铸铝件覆盖件占比
   */
  dyzljFgj: "",

  /**
   * 铝合计覆盖件占比
   */
  lhjFgj: "",

  /**
   * 镁合金车身结构占比
   */
  mhjCsjg: "",

  /**
   * 镁合金覆盖件占比
   */
  mhjFgj: "",

  /**
   * 纤维增强塑料车身结构占比
   */
  xwzqslCsjg: "",

  /**
   * 硬塑料，包括SMC车身结构占比
   */
  yslCsjg: "",

  /**
   * 热塑性塑料车身结构占比
   */
  rsxslCsjg: "",

  /**
   * 弹性体车身结构占比
   */
  txtCsjg: "",

  /**
   * 非金属车身结构占比
   */
  fjsCsjg: "",

  /**
   * 纤维增强塑料覆盖件占比
   */
  xwzqslFgj: "",

  /**
   * 硬塑料，包括SMC覆盖件占比
   */
  yslFgj: "",

  /**
   * 热塑性塑料覆盖件占比
   */
  rsxslFgj: "",

  /**
   * 弹性体覆盖件占比
   */
  txtFgj: "",

  /**
   * 非金属覆盖件占比
   */
  fjsFgj: "",

  /**
   * 其他材料车身结构占比
   */
  qtclCsjg: "",

  /**
   * 其他材料覆盖件占比
   */
  qtclFgj: "",

  /**
   * 钢点焊（个）
   */
  ghd: "",

  /**
   * 铝点焊（个）
   */
  lhd: "",

  /**
   * 钢螺柱焊（个）
   */
  glzh: "",

  /**
   * 铝螺柱焊（个）
   */
  llzh: "",

  /**
   * 板材间凸焊（个）
   */
  bcjth: "",

  /**
   * 板材-标准件凸焊（个）
   */
  bzjth: "",

  /**
   * 摩擦搅拌焊（个）
   */
  mcjbhmcjbh: "",

  /**
   * 摩擦元件焊（个）
   */
  mcyjh: "",

  /**
   * 钢MAG焊（mm）
   */
  gmagh: "",

  /**
   * 铝MIG/TIG焊（mm）
   */
  lmigh: "",

  /**
   * CMT（mm）
   */
  cmt: "",

  /**
   * MIG钎焊（mm）
   */
  migqh: "",

  /**
   * 钢传统激光焊（mm）
   */
  gctjgh: "",

  /**
   * 铝传统激光焊（mm）
   */
  lctjgh: "",

  /**
   * 钢长距离激光焊（mm）
   */
  gcjljgh: "",

  /**
   * 铝长距离激光焊（mm）
   */
  lcjljgh: "",

  /**
   * 钢激光钎焊（mm）
   */
  gjgqh: "",

  /**
   * 拌搅摩擦焊（mm）
   */
  jbmch: "",

  /**
   * SPR（个）
   */
  spr: "",

  /**
   * 冲铆（个）
   */
  cm: "",

  /**
   * 控制冲铆（个）
   */
  kzcm: "",

  /**
   * 抽芯拉铆（个）
   */
  cxlm: "",

  /**
   * 拉铆螺母或螺栓（个）
   */
  lmlm: "",

  /**
   * 盲孔铆（个）
   */
  mkm: "",

  /**
   * 压力连接（个）
   */
  yllj: "",

  /**
   * 包边（mm）
   */
  bb: "",

  /**
   * 螺接（个）
   */
  lj: "",

  /**
   * 嵌入螺接（个）
   */
  qrlj: "",

  /**
   * 粘钉（个）
   */
  zd: "",

  /**
   * 流钻螺丝（个）
   */
  lzls: "",

  /**
   * 结构胶（mm）
   */
  jgj: "",

  /**
   * 膨胀胶（mm）
   */
  pzj: "",

  /**
   * 折边胶（mm）
   */
  cbj: "",

  /**
   * 间隙密封胶（mm）
   */
  jxmfj: "",

  /**
   * 胶接总数（mm）
   */
  jzzs: "",

  /**
   * 可用性（%）
   */
  kyx: "",

  /**
   * 机械化程度（%）
   */
  jxhcd: "",

  /**
   * 车身生产周期
   */
  sczq: "",

  /**
   * 车身生产节拍
   */
  scjp: "",

  /**
   * 材料利用率
   */
  cllyl: "",

  /**
   * 车身零件数量
   */
  ljzs: "",

  /**
   * 低碳策略
   */
  dtcl: "",
});
/**产业类型 */
const rules = reactive<FormRules<any>>({
  companyName: [{ required: true, message: "请填写企业全称", trigger: "blur" }],
  companyPerson: [{ required: true, message: "请填写联系人", trigger: "blur" }],
  position: [{ required: true, message: "请填写职务", trigger: "blur" }],
  phone: [{ required: true, message: "请填写电话", trigger: "blur" }],
  email: [{ required: true, message: "请填写电子邮箱", trigger: "blur" }],
  address: [{ required: true, message: "请填写地址", trigger: "blur" }],
  carName: [{ required: true, message: "请填写报名车型", trigger: "blur" }],
  marketTime: [{ required: true, message: "请填写上市时间", trigger: "blur" }],
});
const queryFormRef = ref(ElForm);
const loading = ref(false);
const ids = ref<number[]>([]);
const total = ref(0);
const queryParams = reactive<any>({
  pageNum: 1,
  pageSize: 10,
});
const imageUrl = ref("");
const vloading = ref(false);
const logoUrl = `${import.meta.env.VITE_APP_BASE_IMPORT_HTTP}/common/upload`;
const handleAvatarSuccess2: UploadProps["onSuccess"] = (
  response,
  uploadFile
) => {
  imageUrl.value = "";
  if (response.code == 200008) {
    ElMessage.error(response.msg);
    return false;
  } else {
    imageUrl.value = URL.createObjectURL(uploadFile.raw!);
    ruleForm.value.logo = response.data.fileUrl;
    ruleForm.value.logoName = response.data.fileName;
  }
  vloading.value = false;
};

const beforeAvatarUpload: UploadProps["beforeUpload"] = (rawFile) => {
  vloading.value = true;
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
  console.log(rawFile.size / 1024 / 1024);
  if (!allowedTypes.includes(rawFile.type)) {
    ElMessage.error("只能上传jpg,png 格式的图像文件！");
    vloading.value = false;
    return false;
  } else if (
    rawFile.size / 1024 / 1024 > 0.5 ||
    rawFile.size / 1024 / 1024 < 0.1
  ) {
    vloading.value = false;
    ElMessage.error("图片大小不合规定");
    return false;
  }
  return true;
};

// 角色表格数据
const roleList = ref<PageQuery[]>();
// 弹窗
const dialog = reactive({
  title: "十佳车身报名管理",
  title1: "批量修改参会类型",
  visible: false,
});

const dateTimeRange = ref("");
watch(dateTimeRange, (newVal) => {
  if (newVal) {
    queryParams.startTime = newVal[0];
    queryParams.endTime = newVal[1];
  } else {
    queryParams.startTime = undefined;
    queryParams.endTime = undefined;
  }
});

/**添加*/
function addbtn() {
  imageUrl.value = "";
  wangEditorKey.value += 1;
  wangEditorKey1.value += 1;
  dialogSort.visible = false;
  ruleForm.value = {};
  if (ruleFormRef.value) {
    ruleFormRef.value.resetFields();
  }
  dialog.visible = true;
}

function daoChuShuJu() {
  RoleAPI.getExcelExport(queryParams).then((res: any) => {
    const filePath = `${import.meta.env.VITE_APP_BASE_HTTP}/${res}`;
    if (filePath) {
      FileAPI.downloadFile(filePath, res);
    }
  });
}

const dialogSort = reactive({
  visible: false,
});

//下载模版
function downloadTemplate() {
  const filePath = `${
    import.meta.env.VITE_APP_BASE_HTTP
  }/wordTemp/sh/嘉宾导入模版.xls`;
  if (filePath) {
    FileAPI.downloadFile(filePath, "嘉宾导入模版.xls");
  }
}

const fileList = ref<UploadUserFile[]>([]);
const handleAvatarSuccess: UploadProps["onSuccess"] = (response) => {
  fileList.value = [];
  if (response.code == 0) {
    ElMessage.success("上传成功");
    handleResetQuery();
  } else {
    ElMessage.error(response.msg);
  }
};

/** 查询 */
function handleQuery() {
  loading.value = true;
  RoleAPI.getPage(queryParams)
    .then((res) => {
      roleList.value = res.records;
      total.value = res.total;
    })
    .finally(() => {
      loading.value = false;
    });
}

/** 重置查询 */
function handleResetQuery() {
  dateTimeRange.value = "";
  queryParams.pageNum = 1;
  queryParams.companyName = "";
  queryParams.companyPerson = "";
  queryParams.phone = "";
  handleQuery();
}

/** 行复选框选中记录选中ID集合 */
function handleSelectionChange(selection: any) {
  ids.value = selection.map((item: any) => item.id);
}

/** 删除 */
function handleDelete(roleId?: number) {
  ElMessageBox.confirm("确认删除已选中的数据项?", "警告", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(
    () => {
      loading.value = true;
      let data = roleId ? [roleId] : ids.value;
      RoleAPI.deleteBatch(data)
        .then(() => {
          ElMessage.success("删除成功");
          handleQuery();
        })
        .finally(() => (loading.value = false));
    },
    () => {
      ElMessage.info("已取消删除");
    }
  );
}
/** 删除 */
function handlePdf(roleId?: number) {
  ElMessageBox.confirm("确认已选下载中的数据项?", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(
    () => {
      loading.value = true;
      let data = roleId ? [roleId] : ids.value;
      RoleAPI.exportWord(data)
        .then((res) => {
          console.log("======================================", res);
          const filePath = `${import.meta.env.VITE_APP_BASE_HTTP}/${res}`;
          if (filePath) {
            FileAPI.downloadFile(filePath, res);
          }
          ElMessage.success("下载成功");
          handleQuery();
        })
        .finally(() => (loading.value = false));
    },
    () => {
      ElMessage.info("已取消下载");
    }
  );
}
/**新增保存 */
const submitForm = async (formEl: FormInstance | undefined, stat: number) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      // ruleForm.value.status = stat;
      RoleAPI.saveOrUpdate(ruleForm.value).then((res) => {
        dialog.visible = false;
        ElMessage.success("保存成功");
        handleQuery();
      });
    } else {
      ElMessage.error("请填写完整信息");
    }
  });
};

/**编辑 */
function toDetail(id: any) {
  wangEditorKey.value += 1;
  wangEditorKey1.value += 1;
  imageUrl.value = "";
  if (ruleFormRef.value) {
    ruleFormRef.value.resetFields();
  }
  RoleAPI.getdetail({ id: id }).then((res: RuleForm) => {
    ruleForm.value.id = res.id;
    /**
     * 企业全称
     */
    ruleForm.value.companyName = res.companyName;

    /**
     * 联系人
     */
    ruleForm.value.companyPerson = res.companyPerson;

    /**
     * 职务
     */
    ruleForm.value.position = res.position;

    /**
     * 电话
     */
    ruleForm.value.phone = res.phone;

    /**
     * 电子邮箱
     */
    ruleForm.value.email = res.email;

    /**
     * 地址
     */
    ruleForm.value.address = res.address;

    /**
     * 报名车型
     */
    ruleForm.value.carName = res.carName;

    /**
     * 上市时间
     */

    ruleForm.value.marketTime = res.marketTime;

    /**
     * 车型简介
     */
    ruleForm.value.carIntroduc = res.carIntroduc;

    /**
     * 白车身长
     */
    ruleForm.value.carLength = res.carLength;

    /**
     * 白车身宽
     */
    ruleForm.value.carWidth = res.carWidth;

    /**
     * 白车身高
     */
    ruleForm.value.carHeight = res.carHeight;

    /**
     * 前轮距
     */
    ruleForm.value.frontWheelbase = res.frontWheelbase;

    /**
     * 后轮距
     */
    ruleForm.value.rearWheelbase = res.rearWheelbase;

    /**
     * 轴距
     */
    ruleForm.value.wheelbase = res.wheelbase;

    /**
     * 投影面积
     */
    ruleForm.value.projectedArea = res.projectedArea;

    /**
     * 静扭转刚度带电池包
     */
    ruleForm.value.jmzgdDdc = res.jmzgdDdc;

    /**
     * 静扭转刚度不带电池包
     */
    ruleForm.value.jmzgdBddc = res.jmzgdBddc;

    /**
     * 静弯曲刚度带电池包
     */
    ruleForm.value.jwqgdDdc = res.jwqgdDdc;

    /**
     * 静弯曲刚度不带电池包
     */
    ruleForm.value.jwqgdBddc = res.jwqgdBddc;

    /**
     * 一阶模态
     */
    ruleForm.value.yjmt = res.yjmt;

    /**
     * 二阶模态
     */
    ruleForm.value.ejmt = res.ejmt;

    /**
     * 轻量化系数
     */
    ruleForm.value.qlhxs = res.qlhxs;

    /**
     * 电池框架长
     */
    ruleForm.value.batteryLength = res.batteryLength;

    /**
     * 电池框架宽
     */
    ruleForm.value.batteryWidth = res.batteryWidth;

    /**
     * 电池框架高
     */
    ruleForm.value.batteryHeight = res.batteryHeight;

    /**
     * 电池框架重量
     */
    ruleForm.value.batteryWeight = res.batteryWeight;

    /**
     * 总重量（包含四门两盖）
     */
    ruleForm.value.totalWeightHsm = res.totalWeightHsm;

    /**
     * 总重量（不包含四门两盖）
     */
    ruleForm.value.totalWeightBhsm = res.totalWeightBhsm;

    /**
     * 前门总成
     */
    ruleForm.value.qmzc = res.qmzc;

    /**
     * 后门总成
     */
    ruleForm.value.hmzc = res.hmzc;

    /**
     * 前盖总成
     */
    ruleForm.value.qgzc = res.qgzc;

    /**
     * 尾门总成
     */
    ruleForm.value.wmzc = res.wmzc;

    /**
     * 翼子板总成
     */
    ruleForm.value.yzbzc = res.yzbzc;

    /**
     * 机舱总成
     */
    ruleForm.value.jczc = res.jczc;

    /**
     * 前地板总成
     */
    ruleForm.value.qdbzc = res.qdbzc;

    /**
     * 后地板总成
     */
    ruleForm.value.hdbzc = res.hdbzc;

    /**
     * 顶盖总成
     */
    ruleForm.value.dgzc = res.dgzc;

    /**
     * 侧围总成
     */
    ruleForm.value.cwzc = res.cwzc;

    /**
     * 后围总成
     */
    ruleForm.value.hwzc = res.hwzc;

    /**
     * 铰链及紧固件等
     */
    ruleForm.value.jljgj = res.jljgj;

    /**
     * 图片材料url
     */
    ruleForm.value.imgUrl = res.imgUrl;

    /**
     * 低强度钢车身结构占比
     */
    ruleForm.value.dqdgCsjg = res.dqdgCsjg;

    /**
     * 高强度钢（HSS）车身结构占比
     */
    ruleForm.value.gqdgCsjg = res.gqdgCsjg;

    /**
     * 先进高强钢（AHSS）车身结构占比
     */
    ruleForm.value.xjgqgCsjg = res.xjgqgCsjg;

    /**
     * 奥氏体不锈钢车身结构占比
     */
    ruleForm.value.astbxgCsjg = res.astbxgCsjg;

    /**
     * 超高强度钢（UHSS）车身结构占比
     */
    ruleForm.value.cgqdgCsjg = res.cgqdgCsjg;

    /**
     * 冲压硬化钢（PHS）车身结构占比
     */
    ruleForm.value.cyyhgCsjg = res.cyyhgCsjg;

    /**
     * 钢合计车身结构占比
     */
    ruleForm.value.ghjCsjg = res.ghjCsjg;

    /**
     * 低强度钢覆盖件占比
     */
    ruleForm.value.dqdgFgj = res.dqdgFgj;

    /**
     * 高强度钢（HSS）覆盖件占
     */
    ruleForm.value.gqdgFgj = res.gqdgFgj;

    /**
     * 先进高强钢（AHSS）覆盖件占比
     */
    ruleForm.value.xjgqgFgj = res.xjgqgFgj;

    /**
     * 奥氏体不锈钢覆盖件占比
     */
    ruleForm.value.astbxgFgj = res.astbxgFgj;

    /**
     * 超高强度钢（UHSS）覆盖件占比
     */
    ruleForm.value.cgqdgFgj = res.cgqdgFgj;

    /**
     * 冲压硬化钢（PHS）覆盖件占比
     */
    ruleForm.value.cyyhgFgj = res.cyyhgFgj;

    /**
     * 钢合计覆盖件占比
     */
    ruleForm.value.ghjcFgj = res.ghjcFgj;

    /**
     * 7系铝板车身结构占比
     */
    ruleForm.value.qxlbCsjg = res.qxlbCsjg;

    /**
     * 6系铝板车身结构占比
     */
    ruleForm.value.lxlbCsjg = res.lxlbCsjg;

    /**
     * 5系铝板车身结构占比
     */
    ruleForm.value.wxlbCsjg = res.wxlbCsjg;

    /**
     * 7系铝型材车身结构占比
     */
    ruleForm.value.qxlxcCsjg = res.qxlxcCsjg;

    /**
     * 6系铝挤压件车身结构占比
     */
    ruleForm.value.lxjyjCsjg = res.lxjyjCsjg;

    /**
     * 高压铸铝件车身结构占比
     */
    ruleForm.value.gyzljCsjg = res.gyzljCsjg;

    /**
     * 低压铸铝件车身结构占比
     */
    ruleForm.value.dyzljCsjg = res.dyzljCsjg;

    /**
     * 铝合计车身结构占比
     */
    ruleForm.value.lhjCsjg = res.lhjCsjg;

    /**
     * 7系铝板覆盖件占比
     */
    ruleForm.value.qxlbFgj = res.qxlbFgj;

    /**
     * 6系铝板覆盖件占比
     */
    ruleForm.value.lxlbFgj = res.lxlbFgj;

    /**
     * 5系铝板覆盖件占比
     */
    ruleForm.value.wxlbFgj = res.wxlbFgj;

    /**
     * 7系铝型材覆盖件占比
     */
    ruleForm.value.qxlxcFgj = res.qxlxcFgj;

    /**
     * 6系铝挤压件覆盖件占比
     */
    ruleForm.value.lxjyjFgj = res.lxjyjFgj;

    /**
     * 高压铸铝件覆盖件占比
     */
    ruleForm.value.gyzljFgj = res.gyzljFgj;

    /**
     * 低压铸铝件覆盖件占比
     */
    ruleForm.value.dyzljFgj = res.dyzljFgj;

    /**
     * 铝合计覆盖件占比
     */
    ruleForm.value.lhjFgj = res.lhjFgj;

    /**
     * 镁合金车身结构占比
     */
    ruleForm.value.mhjCsjg = res.mhjCsjg;

    /**
     * 镁合金覆盖件占比
     */
    ruleForm.value.mhjFgj = res.mhjFgj;

    /**
     * 纤维增强塑料车身结构占比
     */
    ruleForm.value.xwzqslCsjg = res.xwzqslCsjg;

    /**
     * 硬塑料，包括SMC车身结构占比
     */
    ruleForm.value.yslCsjg = res.yslCsjg;

    /**
     * 热塑性塑料车身结构占比
     */
    ruleForm.value.rsxslCsjg = res.rsxslCsjg;

    /**
     * 弹性体车身结构占比
     */
    ruleForm.value.txtCsjg = res.txtCsjg;

    /**
     * 非金属车身结构占比
     */
    ruleForm.value.fjsCsjg = res.fjsCsjg;

    /**
     * 纤维增强塑料覆盖件占比
     */
    ruleForm.value.xwzqslFgj = res.xwzqslFgj;

    /**
     * 硬塑料，包括SMC覆盖件占比
     */
    ruleForm.value.yslFgj = res.yslFgj;

    /**
     * 热塑性塑料覆盖件占比
     */
    ruleForm.value.rsxslFgj = res.rsxslFgj;

    /**
     * 弹性体覆盖件占比
     */
    ruleForm.value.txtFgj = res.txtFgj;

    /**
     * 非金属覆盖件占比
     */
    ruleForm.value.fjsFgj = res.fjsFgj;

    /**
     * 其他材料车身结构占比
     */
    ruleForm.value.qtclCsjg = res.qtclCsjg;

    /**
     * 其他材料覆盖件占比
     */
    ruleForm.value.qtclFgj = res.qtclFgj;

    /**
     * 钢点焊（个）
     */
    ruleForm.value.ghd = res.ghd;

    /**
     * 铝点焊（个）
     */
    ruleForm.value.lhd = res.lhd;

    /**
     * 钢螺柱焊（个）
     */
    ruleForm.value.glzh = res.glzh;

    /**
     * 铝螺柱焊（个）
     */
    ruleForm.value.llzh = res.llzh;

    /**
     * 板材间凸焊（个）
     */
    ruleForm.value.bcjth = res.bcjth;

    /**
     * 板材-标准件凸焊（个）
     */
    ruleForm.value.bzjth = res.bzjth;

    /**
     * 摩擦搅拌焊（个）
     */
    ruleForm.value.mcjbhmcjbh = res.mcjbhmcjbh;

    /**
     * 摩擦元件焊（个）
     */
    ruleForm.value.mcyjh = res.mcyjh;

    /**
     * 钢MAG焊（mm）
     */
    ruleForm.value.gmagh = res.gmagh;

    /**
     * 铝MIG/TIG焊（mm）
     */
    ruleForm.value.lmigh = res.lmigh;

    /**
     * CMT（mm）
     */
    ruleForm.value.cmt = res.cmt;

    /**
     * MIG钎焊（mm）
     */
    ruleForm.value.migqh = res.migqh;

    /**
     * 钢传统激光焊（mm）
     */
    ruleForm.value.gctjgh = res.gctjgh;

    /**
     * 铝传统激光焊（mm）
     */
    ruleForm.value.lctjgh = res.lctjgh;

    /**
     * 钢长距离激光焊（mm）
     */
    ruleForm.value.gcjljgh = res.gcjljgh;

    /**
     * 铝长距离激光焊（mm）
     */
    ruleForm.value.lcjljgh = res.lcjljgh;

    /**
     * 钢激光钎焊（mm）
     */
    ruleForm.value.gjgqh = res.gjgqh;

    /**
     * 拌搅摩擦焊（mm）
     */
    ruleForm.value.jbmch = res.jbmch;

    /**
     * SPR（个）
     */
    ruleForm.value.spr = res.spr;

    /**
     * 冲铆（个）
     */
    ruleForm.value.cm = res.cm;

    /**
     * 控制冲铆（个）
     */
    ruleForm.value.kzcm = res.kzcm;

    /**
     * 抽芯拉铆（个）
     */
    ruleForm.value.cxlm = res.cxlm;

    /**
     * 拉铆螺母或螺栓（个）
     */
    ruleForm.value.lmlm = res.lmlm;

    /**
     * 盲孔铆（个）
     */
    ruleForm.value.mkm = res.mkm;

    /**
     * 压力连接（个）
     */
    ruleForm.value.yllj = res.yllj;

    /**
     * 包边（mm）
     */
    ruleForm.value.bb = res.bb;

    /**
     * 螺接（个）
     */
    ruleForm.value.lj = res.lj;

    /**
     * 嵌入螺接（个）
     */
    ruleForm.value.qrlj = res.qrlj;

    /**
     * 粘钉（个）
     */
    ruleForm.value.zd = res.zd;

    /**
     * 流钻螺丝（个）
     */
    ruleForm.value.lzls = res.lzls;

    /**
     * 结构胶（mm）
     */
    ruleForm.value.jgj = res.jgj;

    /**
     * 膨胀胶（mm）
     */
    ruleForm.value.pzj = res.pzj;

    /**
     * 折边胶（mm）
     */
    ruleForm.value.cbj = res.cbj;

    /**
     * 间隙密封胶（mm）
     */
    ruleForm.value.jxmfj = res.jxmfj;

    /**
     * 胶接总数（mm）
     */
    ruleForm.value.jzzs = res.jzzs;

    /**
     * 可用性（%）
     */
    ruleForm.value.kyx = res.kyx;

    /**
     * 机械化程度（%）
     */
    ruleForm.value.jxhcd = res.jxhcd;

    /**
     * 车身生产周期
     */
    ruleForm.value.sczq = res.sczq;

    /**
     * 车身生产节拍
     */
    ruleForm.value.scjp = res.scjp;

    /**
     * 材料利用率
     */
    ruleForm.value.cllyl = res.cllyl;

    /**
     * 车身零件数量
     */
    ruleForm.value.ljzs = res.ljzs;

    /**
     * 低碳策略
     */
    ruleForm.value.dtcl = res.dtcl;

    dialog.visible = true;
  });
}

const bomLoading = ref(false);
// 所属节点
const options1 = ref<any>([]);

/** 关键词查询企业 */
function onInputName(val: string) {
  if (val) {
    bomLoading.value = true;
    let params = {
      name: val,
    };
    RoleAPI.getBomList(params)
      .then((res) => {
        bomLoading.value = false;
        options1.value = res;
      })
      .finally(() => {
        bomLoading.value = false;
      });
  }
}

/** Bom选择变化处理 */
function handleBomChange(val) {
  const selectedBom = options1.value.find((item) => item.bomName === val);
  if (selectedBom) {
    ruleForm.value.bomId = selectedBom.bomId;
    ruleForm.value.bomCode = selectedBom.bomCode;
    ruleForm.value.bomName = val;
  }
}

onMounted(() => {
  handleQuery();
});
</script>
<style lang="scss" scoped>
.btncss {
  width: 100%;
  width: 100%;
  display: flex;
  justify-content: center !important;
}

.editors {
  height: 500px;
  border: 1px solid #c0c4cc;
  overflow-y: hidden;
  border-radius: 5px;
}

:deep(.avatar-uploader .avatar) {
  width: 100px;
  height: 100px;
  display: block;
}

:deep(.avatar-uploader .el-upload) {
  border: 1px dashed #474f61;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: 0.2s;
}

:deep(.avatar-uploader .el-upload:hover) {
  border-color: var(--el-color-primary);
}

:deep(.el-icon.avatar-uploader-icon) {
  font-size: 28px;
  color: #8c939d;
  width: 100px;
  height: 100px;
  height: 100px;
  text-align: center;
}

.image-slot {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.bmb {
  margin-bottom: 30px;
  .t-a-c {
    text-align: center;
  }
  .grey-bg {
    background-color: rgb(231, 231, 231);
  }
  .d-f {
    display: flex;
  }
  .link-span {
    line-height: 50px;
    width: 70px;
    text-align: center;
  }

  table {
    border-right: 1px solid #000000;
    border-bottom: 1px solid #000000;
    text-align: center;
  }

  table th {
    border-left: 1px solid #000000;
    border-top: 1px solid #000000;
  }

  table td {
    border-left: 1px solid #000000;
    border-top: 1px solid #000000;
    width: 20%;
  }
  .title:before {
    color: var(--el-color-danger);
    content: "*";
    margin-right: 4px;
  }
}
</style>
